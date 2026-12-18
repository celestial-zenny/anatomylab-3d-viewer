/* AnatomyLab · viewer3d.js — 3D atlas (ES module, loaded only on #/3d).
   Three.js + GLTFLoader (+ meshopt decoder) + OrbitControls from cdn.jsdelivr.net. Meshes come from
   models/<region>-<layer>.glb (BodyParts3D, simplified and compressed by tools/glb).
   mount(el, api, focus) builds the viewer inside el and returns an unmount() function.
   focus (optional) = { ids, title, sub, study: {module, topic}, lesion: {name, site, nerves, paralysed} }:
   those structures are loaded first, highlighted and framed by the camera. In lesion mode the
   paralysed muscles are dimmed instead of highlighted.
   opts (optional) = { quiz: true, layers: [...], onPick(id|null) }: quiz mode. Side panel and
   labels are hidden, taps go to onPick, and the returned unmount function carries .ctl with
   ready / mark / pulse / hide / unhideAll / frame / reset for the 3D quiz. */

const THREE_VER = "0.187.0";
const CDN = `https://cdn.jsdelivr.net/npm/three@${THREE_VER}`;
/* The Android app bundles three.js (app/vendor) and sets window.AL_LOCAL_LIBS, so it makes no
   network calls. Its index.html also has an import map for the bare "three" specifier. */
const lib = p => window.AL_LOCAL_LIBS
  ? new URL("../vendor/three/" + (p || "build/three.module.js"), import.meta.url).href
  : `${CDN}/${p ? p + "/" : ""}+esm`;
const OLD_STL_CACHE = "al3d-stl-v1"; // raw STLs from earlier versions: deleted to free space
const PARALLEL = 4;                 // simultaneous downloads

const LAYER_COLORS = { bone: 0xe8dcc4, muscle: 0xb5483f, nerve: 0xf2c94c, artery: 0xff2a1a, vein: 0x3f6fd8 };

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); }
  catch (e) { return false; }
}

/* fetch a model file once; afterwards serve it from the Cache API (D.GLB_CACHE) */
async function getModel(url, cacheName, signal) {
  let cache = null;
  try { if ("caches" in window) cache = await caches.open(cacheName); } catch (e) { cache = null; }
  if (cache) { const hit = await cache.match(url); if (hit) return hit.arrayBuffer(); }
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("HTTP " + res.status);
  if (cache) {
    try { // drop older builds of the same file
      const base = url.split("?")[0];
      for (const k of await cache.keys()) if (k.url.split("?")[0] === base && k.url !== url) await cache.delete(k);
      await cache.put(url, res.clone());
    } catch (e) { /* storage full: still usable */ }
  }
  return res.arrayBuffer();
}
/* KB of these structures that are not yet saved on the device */
export async function uncachedKB(list, D) {
  try { return (await D.modelKB(list)).todo; } catch (e) { return 0; }
}
export const BIG_KB = 10 * 1024; // ask before downloading more than this
if ("caches" in window) caches.delete(OLD_STL_CACHE).catch(() => {});

const mb = kb => kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : kb + " KB";

export function mount(el, api, focus, opts) {
  opts = opts || {};
  const quizMode = !!opts.quiz;
  const { D, esc, goTopic, moduleName } = api;
  const S = D.STRUCTURES_3D;
  const byLayer = id => S.filter(s => s.layer === id);
  const layers = D.LAYERS_3D.map(L => ({ ...L, items: byLayer(L.id) }));

  el.innerHTML = `
    <div class="v3d-wrap${quizMode ? " v3d-quiz" : ""}">
      <div class="v3d-stage" id="v3d-stage">
        <div class="v3d-msg" id="v3d-msg">Loading 3D engine…</div>
        <div class="v3d-label hidden" id="v3d-label"></div>
        <div class="v3d-hud">
          <button class="btn small" id="v3d-reset" title="Fit the model back into view">Reset view</button>
        </div>
        <div class="v3d-progress hidden" id="v3d-progress">
          <div class="v3d-ptext"><span id="v3d-ptxt"></span><button class="btn small danger hidden" id="v3d-retry">Retry failed</button></div>
          <div class="bar"><div id="v3d-pbar" style="width:0%"></div></div>
        </div>
      </div>
      <div class="v3d-side">
        <div class="v3d-layers" id="v3d-layers">
          ${layers.map(L => `<label class="v3d-layer${L.items.length ? "" : " off"}">
            <input type="checkbox" data-layer="${L.id}" ${L.id === "bone" || (quizMode && (opts.layers || []).includes(L.id)) ? "checked" : ""} ${L.items.length ? "" : "disabled"}>
            <i style="background:#${LAYER_COLORS[L.id].toString(16).padStart(6, "0")}"></i>
            <span>${esc(L.name)}</span>
            <small data-layerinfo="${L.id}">${L.items.length ? `${L.items.length}${L.items.some(s => s.schematic) ? L.items.every(s => s.schematic) ? " · schematic course" : " · partly schematic" : ""}` : "not in dataset"}</small></label>`).join("")}
        </div>
        <p class="small muted" id="v3d-cachenote"></p>
        <div class="panel v3d-info" id="v3d-info"><p class="hint">Tap a structure to identify it. Drag to rotate, pinch to zoom, two-finger drag to pan.</p></div>
      </div>
    </div>`;

  const $ = s => el.querySelector(s);
  const msg = (html) => { const m = $("#v3d-msg"); m.innerHTML = html; m.classList.toggle("hidden", !html); };

  if (!hasWebGL()) {
    msg(`<b>3D isn't available on this device.</b><br>Your browser or graphics driver doesn't support WebGL, which the 3D atlas needs. Everything else in AnatomyLab works normally. Try the <a href="#/dissect">2D dissection</a> instead.`);
    $("#v3d-reset").disabled = true;
    el.querySelectorAll("[data-layer]").forEach(c => c.disabled = true);
    const none = () => {}; none.ctl = null; none.noWebGL = true; return none;
  }

  let dead = false, renderer, scene, camera, controls, model, raf = 0, ro;
  const abort = new AbortController();
  const state = {};          // id -> { status: "idle"|"loading"|"done"|"failed", meshes: [], material }
  S.forEach(s => state[s.id] = { status: "idle", meshes: [] });
  let job = { total: 0, done: 0, failed: [] };
  let queue = [], active = 0, selected = null, fitted = false, fittedAll = false, userMoved = false;
  const lesion = focus && focus.lesion;
  const focusIds = new Set(focus ? focus.ids.filter(id => state[id]) : []);
  const forced = new Set(focusIds);   // shown even while their layer toggle is off
  const paralysed = new Set(lesion ? lesion.paralysed : []);
  const injured = new Set(lesion ? lesion.injured || [] : []); // nerve tubes shown in red
  const marks = new Map();           // quiz: id -> colour
  const hiddenIds = new Set();       // quiz peel mode
  let readyResolve; const ready = new Promise(r => readyResolve = r);

  const visibleLayers = () => new Set([...el.querySelectorAll("[data-layer]:checked")].map(c => c.dataset.layer));
  const isVisible = s => !hiddenIds.has(s.id) && (visibleLayers().has(s.layer) || forced.has(s.id));
  function syncToggles() { // a layer that only shows the focused structures reads as "partly on"
    el.querySelectorAll("[data-layer]").forEach(c => { c.indeterminate = !c.checked && byLayer(c.dataset.layer).some(s => forced.has(s.id)); });
  }

  function render() { if (!dead && renderer) renderer.render(scene, camera); }
  function requestRender() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); }

  function showProgress() {
    const p = $("#v3d-progress"); if (!p) return;
    const busy = job.done + job.failed.length < job.total;
    p.classList.toggle("hidden", !busy && !job.failed.length);
    $("#v3d-ptxt").textContent = busy
      ? `Loading ${job.done}/${job.total} structures`
      : job.failed.length ? `${job.failed.length} structure${job.failed.length > 1 ? "s" : ""} failed to download` : "";
    $("#v3d-pbar").style.width = (job.total ? (job.done / job.total) * 100 : 0) + "%";
    $("#v3d-retry").classList.toggle("hidden", !job.failed.length || busy);
  }

  function request(list) {
    const todo = list.filter(s => state[s.id].status === "idle" || state[s.id].status === "failed");
    if (!todo.length) return;
    if (job.done + job.failed.length >= job.total) job = { total: 0, done: 0, failed: [] }; // previous batch finished
    todo.forEach(s => { state[s.id].status = "loading"; job.failed = job.failed.filter(f => f !== s); });
    job.total += todo.length;
    queue.push(...todo);
    showProgress(); pump();
  }

  function pump() {
    while (active < PARALLEL && queue.length && !dead) {
      const s = queue.shift(); active++;
      loadStructure(s).then(() => { state[s.id].status = "done"; job.done++; },
        err => { if (dead) return; console.warn("3D: failed", s.id, err && err.message); state[s.id].status = "failed"; job.failed.push(s); })
        .finally(() => { active--; if (dead) return; showProgress(); onBatchProgress(); pump(); });
    }
  }

  let GLTFLoader, MeshoptDecoder, THREE, OrbitControls;
  const groups = {}; // region-layer key -> Promise of the parsed glTF scene
  function loadGroup(key) {
    if (!groups[key]) groups[key] = (async () => {
      const man = await D.modelManifest();
      if (!man.files[key]) throw new Error("no model file for " + key);
      const buf = await getModel(D.glbUrl(key, man), D.GLB_CACHE, abort.signal);
      const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.parseAsync(buf, "");
      gltf.scene.updateMatrixWorld(true);
      return gltf.scene;
    })().catch(e => { delete groups[key]; throw e; });
    return groups[key];
  }
  /* Nerves and main vessels missing from BodyParts3D: a tube along a smooth curve through landmark points. Each
     point is a fraction of a bone's bounding box, so the course follows the bone model. */
  let hitMat = null;
  function addTube(s, root) {
    const boxes = {};
    const pts = s.path.map(([bone, fx, fy, fz]) => {
      if (!boxes[bone]) { const n = root.getObjectByName(bone); if (!n) throw new Error("no bone " + bone); boxes[bone] = new THREE.Box3().setFromObject(n); }
      const { min, max } = boxes[bone];
      return new THREE.Vector3(min.x + fx * (max.x - min.x), min.y + fy * (max.y - min.y), min.z + fz * (max.z - min.z));
    });
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const segs = Math.max(24, Math.round(curve.getLength() / 4));
    const hurt = injured.has(s.id);
    const mat = new THREE.MeshStandardMaterial({ color: hurt ? 0xd8322a : LAYER_COLORS[s.layer], roughness: 0.45, emissive: hurt ? 0xff2a1a : 0x000000, emissiveIntensity: hurt ? 0.55 : 0.45 });
    state[s.id].material = mat;
    if (!hitMat) hitMat = new THREE.MeshBasicMaterial({ visible: false });
    [[s.r, mat, 10], [Math.max(s.r * 2.2, 5), hitMat, 6]].forEach(([r, m, radial]) => { // thin tube + wider invisible one so it's easy to tap
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, radial, false), m);
      mesh.userData.sid = s.id; mesh.visible = isVisible(s);
      model.add(mesh); state[s.id].meshes.push(mesh);
    });
  }
  async function loadStructure(s) {
    const root = await loadGroup(D.groupKey(s));
    if (dead) return;
    if (s.schematic) return addTube(s, root);
    const node = root.getObjectByName(s.id);
    if (!node) throw new Error("not in model file");
    const parts = []; node.traverse(o => { if (o.isMesh) parts.push(o); });
    const mat = paralysed.has(s.id)
      ? new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9, transparent: true, opacity: 0.35, depthWrite: false })
      : new THREE.MeshStandardMaterial({ color: LAYER_COLORS[s.layer], roughness: s.layer === "bone" ? 0.75 : 0.55, metalness: 0.0 });
    state[s.id].material = mat;
    parts.forEach(part => {
      const geo = part.geometry;
      if (!geo.attributes.normal) geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.applyMatrix4(part.matrixWorld); // quantized positions carry their scale/offset on the node
      mesh.userData.sid = s.id;
      mesh.visible = isVisible(s);
      model.add(mesh);
      state[s.id].meshes.push(mesh);
    });
  }

  function onBatchProgress() {
    // centre + fit once the first bones are in, so the user sees something early
    const anchor = state.humerus || state.femur; // first long bone of the region
    if (!fitted && anchor && anchor.status === "done") { centreModel(); fitCamera(); fitted = true; }
    const batchDone = job.total && job.done + job.failed.length >= job.total;
    if (batchDone && job.done && !userMoved && !fittedAll) { // refit once the whole first batch is in
      if (!fitted) centreModel();
      const fb = focusBox(); fitCamera(fb.isEmpty() ? null : fb); fitted = true; fittedAll = true;
    }
    if (batchDone) { paint(); readyResolve(S.filter(x => state[x.id].status === "done").map(x => x.id)); }
    if (fitted && batchDone) { updateClipping(); refreshCacheNote(); }
    requestRender();
  }

  /* BodyParts3D shares one coordinate frame (mm, Z = up). Rotate to Y-up once, then
     shift the whole model so the loaded bones sit at the origin. */
  function centreModel() {
    model.position.set(0, 0, 0); model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3());
    model.position.sub(c); model.updateMatrixWorld(true);
  }
  function visibleBox() {
    const box = new THREE.Box3();
    model.traverse(o => { if (o.isMesh && o.visible) box.expandByObject(o); });
    return box;
  }
  function focusBox() {
    const box = new THREE.Box3();
    focusIds.forEach(id => state[id].meshes.forEach(m => box.expandByObject(m)));
    return box;
  }
  function fitCamera(boxArg) {
    let box = boxArg || visibleBox(); if (box.isEmpty()) box = new THREE.Box3().setFromObject(model);
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
    const radius = Math.max(size.length() / 2, 40);
    const t = Math.tan(camera.fov * Math.PI / 360);
    const dist = Math.max(size.y / 2 / t, size.x / 2 / (t * camera.aspect)) * 1.12 + size.z / 2; // fit the box's front face
    camera.position.copy(centre).add(new THREE.Vector3(0, 0, dist)); // default front-on view
    camera.near = dist / 100; camera.far = dist * 10; camera.updateProjectionMatrix();
    controls.target.copy(centre); controls.minDistance = radius * 0.15; controls.maxDistance = dist * 4;
    controls.update(); requestRender();
  }
  function updateClipping() {
    const box = new THREE.Box3().setFromObject(model); if (box.isEmpty()) return;
    const r = box.getSize(new THREE.Vector3()).length();
    camera.far = Math.max(camera.far, camera.position.distanceTo(controls.target) + r * 2); camera.updateProjectionMatrix();
  }

  /* highlight: the tapped structure, else the focus set (not in lesion mode — there the
     paralysed muscles are already greyed out) */
  function paint() {
    Object.entries(state).forEach(([id, st]) => {
      if (!st.material || paralysed.has(id)) return;
      if (injured.has(id) && !marks.has(id) && selected !== id) { st.material.emissive.setHex(0xff2a1a); st.material.emissiveIntensity = 0.55; return; }
      if (marks.has(id)) { st.material.emissive.setHex(marks.get(id)); st.material.emissiveIntensity = 0.6; return; }
      const on = selected ? id === selected : (!lesion && focusIds.has(id));
      st.material.emissive.setHex(on ? 0xc0412b : 0x000000); // atlas accent (oxblood, brightened for the dark stage)
      st.material.emissiveIntensity = 0.45;
    });
    requestRender();
  }
  const nameOf = id => (S.find(x => x.id === id) || { name: id }).name;
  const studyBtn = (mod, topic, label) => `<button class="btn accent" data-study="${mod}|${topic}" style="width:100%;justify-content:center;margin-top:10px">Study this: ${esc(label || moduleName(mod))}</button>`;
  const chipList = ids => `<div class="v3d-chips">${[...ids].map(id => `<button class="chip" data-pick="${id}">${esc(nameOf(id))}</button>`).join("")}</div>`;
  function focusPanel() {
    if (!focus) return `<p class="hint">Tap a structure to identify it. Drag to rotate, pinch to zoom, two-finger drag to pan.</p>`;
    if (lesion) return `<div class="kicker">Lesion mode</div><h2>${esc(lesion.name)}</h2><div class="sub">${esc(lesion.site)}</div>
      <h4>Injured nerve${lesion.nerves.length > 1 ? "s" : ""}</h4><ul class="tight v3d-injured">${lesion.nerves.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
      <p class="hint">${injured.size ? `Shown in red: ${esc([...injured].map(nameOf).join(", "))}. Nerves are drawn as a schematic course, not traced from a scan.` : "This nerve isn't drawn in 3D."}</p>
      <h4>Paralysed muscles (greyed out)</h4>${paralysed.size ? chipList(paralysed) : `<p class="hint">None of the 3D muscles are named in this lesion's motor list.</p>`}
      ${studyBtn(focus.study.module, focus.study.topic, "Lesion Simulator")}`;
    return `<h2>${esc(focus.title)}</h2><div class="sub">${esc(focus.sub || "")}</div>
      <h4>Highlighted in 3D</h4>${chipList(focusIds)}
      ${studyBtn(focus.study.module, focus.study.topic)}`;
  }
  function bindPanel() {
    el.querySelectorAll("[data-study]").forEach(b => b.onclick = () => { const [m, t] = b.dataset.study.split("|"); goTopic(m, t); });
    el.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => select(b.dataset.pick));
    const back = $("#v3d-back"); if (back) back.onclick = () => select(null);
  }
  function select(id) {
    if (id && !state[id].material) return;
    selected = id;
    const info = $("#v3d-info"), label = $("#v3d-label");
    label.classList.toggle("hidden", !id && !focus);
    if (!id) {
      if (focus) label.innerHTML = lesion ? `<span class="v3d-red">${esc(lesion.name)}</span> · ${injured.size ? "injured nerve red, " : ""}paralysed muscles greyed` : `${esc(focus.title)} · ${focusIds.size} highlighted`;
      info.innerHTML = focusPanel(); bindPanel(); paint(); return;
    }
    const s = S.find(x => x.id === id), L = D.LAYERS_3D.find(l => l.id === s.layer);
    label.innerHTML = `${esc(s.name)}${s.schematic ? " · schematic course" : ""}${paralysed.has(id) ? " · paralysed" : ""}${injured.has(id) ? " · injured" : ""} <a href="#" id="v3d-label-go">study →</a>`;
    $("#v3d-label-go").onclick = e => { e.preventDefault(); goTopic(s.link.module, s.link.topic); };
    info.innerHTML = `<h2>${esc(s.name)}</h2><div class="sub">${esc(L.name.replace(/ies$/, "y").replace(/s$/, ""))} · right side · ${s.schematic ? "schematic course" : s.files.length > 1 ? s.files.length + " parts" : "1 part"}${injured.has(id) ? ` · <b class="v3d-red">injured in ${esc(lesion.name)}</b>` : ""}${paralysed.has(id) ? ` · <b class="v3d-red">paralysed in ${esc(lesion.name)}</b>` : ""}</div>
      ${studyBtn(s.link.module, s.link.topic)}
      <button class="btn ghost small" id="v3d-back" style="width:100%;justify-content:center;margin-top:8px">${focus ? "← Back to " + esc(lesion ? lesion.name : focus.title) : "Clear selection"}</button>`;
    bindPanel(); paint();
  }

  /* tap (not drag) → raycast */
  let down = null;
  function onDown(e) { down = { x: e.clientX, y: e.clientY, t: performance.now() }; }
  function onUp(e) {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
    if (moved > 8 || dt > 600) return;
    const r = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(model.children.filter(m => m.visible), false);
    const hit = hits.length ? hits[0].object.userData.sid : null;
    if (quizMode) { if (opts.onPick) opts.onPick(hit); return; }
    select(hit);
  }

  async function setLayer(id, on) {
    if (on) { // data saver: confirm big downloads first
      const kb = await uncachedKB(byLayer(id), D);
      if (dead) return;
      if (kb > BIG_KB && !confirm(`Turning on ${D.LAYERS_3D.find(l => l.id === id).name} downloads about ${mb(kb)}. It downloads once and is then saved on this device. Continue?`)) {
        const c = el.querySelector(`[data-layer="${id}"]`); if (c) c.checked = false; syncToggles(); return;
      }
    }
    if (!on) byLayer(id).forEach(s => forced.delete(s.id));
    byLayer(id).forEach(s => state[s.id].meshes.forEach(m => m.visible = isVisible(s)));
    syncToggles();
    if (!on && selected && S.find(s => s.id === selected).layer === id) select(null);
    if (on) request(byLayer(id));
    requestRender();
  }

  async function boot() {
    try {
      const [T, gl, mo, orbit] = await Promise.all([
        import(lib("")),
        import(lib("examples/jsm/loaders/GLTFLoader.js")),
        import(lib("examples/jsm/libs/meshopt_decoder.module.js")),
        import(lib("examples/jsm/controls/OrbitControls.js"))
      ]);
      THREE = T; GLTFLoader = gl.GLTFLoader; MeshoptDecoder = mo.MeshoptDecoder; OrbitControls = orbit.OrbitControls;
      await MeshoptDecoder.ready;
    } catch (e) {
      if (dead) return;
      msg(`<b>Couldn't load the 3D engine.</b><br>Check your connection and try again.<br><button class="btn small" id="v3d-boot-retry" style="margin-top:10px">Retry</button>`);
      $("#v3d-boot-retry").onclick = () => { msg("Loading 3D engine…"); boot(); };
      return;
    }
    if (dead) return;
    const stage = $("#v3d-stage");
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch (e) {
      msg(`<b>3D isn't available on this device.</b><br>WebGL could not start. Try the <a href="#/dissect">2D dissection</a> instead.`); return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // transparent: the stage background (CSS) shows through
    stage.prepend(renderer.domElement);
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(35, 1, 1, 5000);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334466, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(1, 1.5, 2); camera.add(key); scene.add(camera);
    model = new THREE.Group(); model.rotation.x = -Math.PI / 2; // BodyParts3D Z-up → Y-up
    const holder = new THREE.Group(); holder.add(model); scene.add(holder);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.screenSpacePanning = true; controls.enableDamping = false;
    controls.addEventListener("change", requestRender);
    controls.addEventListener("start", () => { userMoved = true; });
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    const resize = () => {
      const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); requestRender();
    };
    ro = new ResizeObserver(resize); ro.observe(stage); resize();
    msg("");
    $("#v3d-reset").onclick = () => { fitCamera(); };  // fits whatever layers are visible
    $("#v3d-retry").onclick = () => request(job.failed.slice());
    el.querySelectorAll("[data-layer]").forEach(c => c.onchange = () => setLayer(c.dataset.layer, c.checked));
    select(null); syncToggles();
    if (quizMode) { const ls = new Set(["bone"].concat(opts.layers || [])); request(S.filter(s => ls.has(s.layer))); }
    else request(S.filter(s => focusIds.has(s.id)).concat(byLayer("bone")));
  }

  // tell the user how much is already saved on the device
  function refreshCacheNote() {
    Promise.all([D.modelManifest(), D.modelKB(S)]).then(([man, kb]) => {
      if (dead) return;
      layers.forEach(L => { // layer sizes from the manifest
        const small = el.querySelector(`[data-layerinfo="${L.id}"]`);
        const mixed = L.items.some(s => s.schematic), real = L.items.find(s => !s.schematic), fr = real && man.files[D.groupKey(real)];
        if (small && fr) small.textContent = `${L.items.length} · ${mb(fr.kb)}${mixed ? " · partly schematic" : ""}`;
      });
      const note = $("#v3d-cachenote"); if (!note) return;
      note.textContent = kb.todo < kb.total ? `${mb(kb.total - kb.todo)} of ${mb(kb.total)} saved on this device, so it won't download again.` : `Models (${mb(kb.total)} in all) download once, then load from this device.`;
    }).catch(() => {});
  }
  refreshCacheNote();

  boot();

  /* ---- quiz controls ---- */
  let pulseRaf = 0;
  function stopPulse() { if (pulseRaf) cancelAnimationFrame(pulseRaf); pulseRaf = 0; }
  const ctl = {
    ready,
    mark(id, hex) { if (hex == null) marks.delete(id); else marks.set(id, hex); paint(); },
    clearMarks() { stopPulse(); marks.clear(); paint(); },
    flash(id, hex, ms = 900) { ctl.mark(id, hex); setTimeout(() => { if (!dead && marks.get(id) === hex) ctl.mark(id, null); }, ms); },
    pulse(id, hex = 0x4ade80, ms = 2600) { // throb so the right answer is easy to spot
      stopPulse(); const st = state[id]; if (!st || !st.material) return;
      const t0 = performance.now(); marks.set(id, hex);
      const tick = now => {
        if (dead) return;
        const t = now - t0; st.material.emissive.setHex(hex);
        st.material.emissiveIntensity = 0.25 + 0.65 * Math.abs(Math.sin(t / 180));
        render();
        if (t < ms) pulseRaf = requestAnimationFrame(tick); else { pulseRaf = 0; paint(); }
      };
      pulseRaf = requestAnimationFrame(tick);
    },
    hide(id) { if (!state[id]) return; hiddenIds.add(id); state[id].meshes.forEach(m => m.visible = false); requestRender(); },
    unhideAll() { hiddenIds.clear(); S.forEach(s => state[s.id].meshes.forEach(m => m.visible = isVisible(s))); requestRender(); },
    frame(ids, margin = 1) { // null → whole visible model; margin > 1 zooms out around the ids
      if (!ids) return fitCamera();
      const box = new THREE.Box3(); ids.forEach(id => state[id] && state[id].meshes.forEach(m => box.expandByObject(m)));
      if (!box.isEmpty() && margin !== 1) { const c = box.getCenter(new THREE.Vector3()), h = box.getSize(new THREE.Vector3()).multiplyScalar(margin / 2); box.set(c.clone().sub(h), c.clone().add(h)); }
      fitCamera(box.isEmpty() ? null : box);
    },
    ghostExcept(id) { // make every other non-bone structure see-through so the target can't hide
      Object.entries(state).forEach(([k, st]) => {
        if (!st.material || paralysed.has(k)) return;
        const ghost = id && k !== id && S.find(x => x.id === k).layer !== "bone";
        st.material.transparent = ghost; st.material.opacity = ghost ? 0.12 : 1; st.material.depthWrite = !ghost; st.material.needsUpdate = true;
      });
      requestRender();
    },
    loaded: () => S.filter(x => state[x.id].status === "done").map(x => x.id)
  };

  function unmount() {
    stopPulse();
    dead = true; abort.abort();
    if (raf) cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    if (controls) controls.dispose();
    if (model) model.traverse(o => { if (o.isMesh) o.geometry.dispose(); });
    Object.values(state).forEach(st => st.material && st.material.dispose());
    if (hitMat) hitMat.dispose();
    if (renderer) { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); }
  }
  unmount.ctl = ctl;
  return unmount;
}
