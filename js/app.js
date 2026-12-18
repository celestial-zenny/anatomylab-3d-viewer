/* AnatomyLab · app.js — router, module renderers, interactions, quiz, progress */
(function () {
"use strict";
const D = window.DATA, SVG = window.SVG;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const view = $("#view");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------------- progress store ---------------- */
const KEY = "anatomylab_v1";
const freshQ = () => ({ best: 0, sessions: 0, last: null });
const freshStore = () => ({ studied: {}, region: "ul", quizR: { ul: freshQ(), ll: freshQ() }, quiz3dR: { ul: freshQ(), ll: freshQ() }, qstats: {} });
/* older saves had one quiz / quiz3d score object: those scores were all upper limb */
function migrate(s) {
  const obj = v => v && typeof v === "object" && !Array.isArray(v);
  const f = freshStore();
  if (!obj(s.quizR)) s.quizR = { ul: Object.assign(freshQ(), obj(s.quiz) ? s.quiz : {}), ll: freshQ() };
  if (!obj(s.quiz3dR)) s.quiz3dR = { ul: Object.assign(freshQ(), obj(s.quiz3d) ? s.quiz3d : {}), ll: freshQ() };
  ["ul", "ll"].forEach(r => { s.quizR[r] = Object.assign(freshQ(), s.quizR[r]); s.quiz3dR[r] = Object.assign(freshQ(), s.quiz3dR[r]); });
  delete s.quiz; delete s.quiz3d;
  if (s.region !== "ll") s.region = "ul";
  return Object.assign(f, s);
}
let store = freshStore();
try { const raw = localStorage.getItem(KEY); if (raw) store = migrate(JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
/* ---------------- per-question stats + simple spaced repetition ----------------
   Stats are keyed by a hash of tag + stem, so reordering the bank keeps them attached
   (editing a stem starts that question afresh). */
const DAY = 864e5;
const INTERVALS = [1, 3, 7, 14, 30]; // days until due again after 1, 2, 3, 4, 5+ correct in a row
const qKey = q => { let h = 5381; const s = q.tag + "|" + q.stem; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0; return "h" + h.toString(36); };
const qStat = q => store.qstats[qKey(q)];
function recordAnswer(q, correct) {
  const k = qKey(q), now = Date.now();
  const st = store.qstats[k] || (store.qstats[k] = { seen: 0, wrong: 0, last: 0, streak: 0, due: 0 });
  st.seen++; st.last = now;
  if (correct) { st.streak++; st.due = now + INTERVALS[Math.min(st.streak, INTERVALS.length) - 1] * DAY; }
  else { st.wrong++; st.streak = 0; st.due = now; }
  save();
}
const isDue = st => st && st.due <= Date.now();
function weakPriority(st) {
  const missRate = st.wrong / st.seen;
  const overdueDays = Math.max(0, (Date.now() - st.due) / DAY);
  return missRate * 3 + (isDue(st) ? 1 + Math.min(overdueDays, 14) / 7 : 0) + (st.streak === 0 && st.wrong ? 1 : 0);
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function weakPool(n, bank = D.QUESTIONS) {
  const seen = bank.filter(q => qStat(q));
  const unseen = shuffle(bank.filter(q => !qStat(q)));
  const weak = seen.filter(q => isDue(qStat(q)) || qStat(q).wrong > 0)
    .sort((a, b) => weakPriority(qStat(b)) - weakPriority(qStat(a)));
  const nWeak = Math.min(weak.length, Math.ceil(n * 0.7));
  let pick = weak.slice(0, nWeak).concat(unseen.slice(0, n - nWeak));
  if (pick.length < n) { // top up with the least-recently seen of the rest
    const rest = seen.filter(q => !pick.includes(q)).sort((a, b) => qStat(a).last - qStat(b).last);
    pick = pick.concat(rest.slice(0, n - pick.length));
  }
  return shuffle(pick);
}
const dueCount = (bank = D.QUESTIONS) => bank.filter(q => isDue(qStat(q))).length;
function topicStats() {
  const tags = D.QUIZ_TAGS.filter(t => t.id !== "all").map(t => ({ ...t, href: "#/quiz/" + t.id }))
    .concat([{ id: "3d-find", name: "3D: find it", icon: "", href: "#/quiz" }, { id: "3d-name", name: "3D: name it", icon: "", href: "#/quiz" }]);
  const all = D.QUESTIONS.concat(BANK3D);
  return tags.map(t => {
    let seen = 0, wrong = 0;
    all.forEach(q => { if (q.tag !== t.id) return; const st = qStat(q); if (st) { seen += st.seen; wrong += st.wrong; } });
    return { ...t, seen, wrong, acc: seen ? Math.round((1 - wrong / seen) * 100) : null };
  });
}
/* 3D quiz "questions": one per structure per type. Keyed like text questions (tag + stem),
   so they share qstats, spaced repetition and weak-spot ranking. */
const buildBank3d = () => (D.STRUCTURES_3D || []).flatMap(s => [
  { tag: "3d-find", stem: s.id, sid: s.id, layer: s.layer },
  { tag: "3d-name", stem: s.id, sid: s.id, layer: s.layer }
]);
let BANK3D = [];

/* ---------------- body region ----------------
   Region-tagged arrays (x.rg: "ul" default · "ll" · "both") are swapped for the chosen
   region's subset, so every module, the search index and the 3D viewer only see that region. */
const REGIONS = { ul: { name: "Upper limb", short: "upper limb", ico: "" }, ll: { name: "Lower limb", short: "lower limb", ico: "" } };
const RKEYS = ["SPACES", "ANASTOMOSES", "NERVES", "LESIONS", "CLINICAL", "CROSSSECTIONS", "QUESTIONS", "STRUCTURES_3D"];
const ALL = {}; RKEYS.forEach(k => { ALL[k] = D[k] || []; });
let region = store.region;
const inRegion = x => { const r = x.rg || "ul"; return r === "both" || r === region; };
const QS = () => store.quizR[region];
const QS3 = () => store.quiz3dR[region];
function applyRegion(r) {
  region = store.region = r === "ll" ? "ll" : "ul";
  RKEYS.forEach(k => { D[k] = ALL[k].filter(inRegion); });
  TOPICS = buildTopics(); BANK3D = buildBank3d(); SEARCH_IDX = buildIndex();
  document.title = "AnatomyLab · " + REGIONS[region].name;
  $$("#region-switch [data-region]").forEach(b => { b.classList.toggle("active", b.dataset.region === region); b.setAttribute("aria-pressed", b.dataset.region === region); });
}

/* ---------------- export / import progress ---------------- */
function exportProgress() {
  const blob = new Blob([JSON.stringify({ app: "AnatomyLab", format: 1, exported: new Date().toISOString(), data: store }, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "anatomylab-progress-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Progress exported");
}
function importProgress(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result), d = j && j.app === "AnatomyLab" ? j.data : null;
      const obj = v => v && typeof v === "object" && !Array.isArray(v);
      if (!obj(d) || !obj(d.studied) || !(obj(d.quiz) || obj(d.quizR)) || (d.qstats !== undefined && !obj(d.qstats))) throw 0;
      if (!confirm("Replace your current progress with the imported file?")) return;
      store = migrate({ studied: d.studied, quiz: d.quiz, quiz3d: d.quiz3d, quizR: d.quizR, quiz3dR: d.quiz3dR, region: d.region, qstats: d.qstats || {} });
      applyRegion(store.region); save(); refreshProgress(); route(); toast("Progress imported");
    } catch (e) { toast("That file isn't an AnatomyLab progress export"); }
  };
  r.readAsText(file);
}

const isStudied = k => !!store.studied[k];
const toggleStudied = k => { store.studied[k] = !store.studied[k]; if (!store.studied[k]) delete store.studied[k]; save(); refreshProgress(); };

const MODULES = [
  { id: "home", ico: "", name: "Home" },
  { id: "spaces", num: "01", ico: "", name: "Spaces & Fossae" },
  { id: "flow", num: "02", ico: "", name: "Flow & Anastomoses" },
  { id: "dissect", num: "03", ico: "", name: "Dissection & Sections" },
  { id: "nerves", num: "04", ico: "", name: "Fascia & Nerve Tracing" },
  { id: "clinical", num: "05", ico: "", name: "Clinical Correlations" },
  { id: "embryo", num: "06", ico: "", name: "Embryology & Anomalies" },
  { id: "lesions", num: "07", ico: "", name: "Nerve Lesion Simulator" },
  { id: "vascular", num: "08", ico: "", name: "Vascular Injury & Bleeding" },
  { id: "3d", ico: "", name: "3D Atlas" },
  { id: "quiz", ico: "", name: "Quiz" },
  { id: "about", ico: "", name: "About" }
].concat(window.AL_APP ? [] : [{ id: "app", ico: "", name: "Get the app" }]); // the Android app doesn't need a download page
let TOPICS = {};
const buildTopics = () => ({
  spaces: D.SPACES.map(s => s.id),
  flow: D.ANASTOMOSES.map(a => a.id),
  dissect: ["dissection"].concat(D.CROSSSECTIONS.map(c => c.id)),
  nerves: D.NERVES.map(n => n.id),
  clinical: D.CLINICAL.map(c => c.id),
  embryo: ["limb-dev"].concat(region === "ll" ? ["ll-dev"] : [], ["ossification", "hematopoiesis", "arches", "shunts", "anomalies"]),
  lesions: D.LESIONS.map(l => l.id),
  vascular: ["cranial", "compartment", "retroperitoneal", "ischemia", "compression"]
});
/* topics mastered in the current region (shared topics count in both) */
const doneCount = () => Object.entries(TOPICS).reduce((a, [m, t]) => a + t.filter(x => isStudied(m + ":" + x)).length, 0);
function moduleProgress(id) {
  const t = TOPICS[id] || []; if (!t.length) return { done: 0, total: 0, pct: 0 };
  const done = t.filter(x => isStudied(id + ":" + x)).length;
  return { done, total: t.length, pct: Math.round(done / t.length * 100) };
}
function refreshProgress() {
  const total = Object.values(TOPICS).reduce((a, t) => a + t.length, 0);
  const pct = total ? Math.round(doneCount() / total * 100) : 0;
  $("#side-progress-pct").textContent = pct + "%";
  $("#side-progress-bar").style.width = pct + "%";
}

/* ---------------- shared UI helpers ---------------- */
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.add("hidden"), 2200);
}
function markBtn(module, topic) {
  const k = module + ":" + topic, done = isStudied(k);
  return `<button class="btn mark-btn ${done ? "done" : ""}" data-mark="${k}">${done ? "Studied (tap to undo)" : "Mark as studied"}</button>`;
}
function quizBtn(tag) { return `<button class="btn ghost small" data-quiztag="${tag}" style="margin-top:8px;width:100%">Quiz on this topic</button>`; }
function clinicalBoxes(arr) { return (arr || []).map(c => `<div class="clinical-box"><div class="cb-title">${esc(c.t)}</div>${c.d}</div>`).join(""); }
function pearlBox(p) { return p ? `<div class="pearl"><b>Exam note.</b> ${p}</div>` : ""; }
function tags(list) { return `<div class="tag-list">${list.map(t => `<span class="tag ${t.type || ""}">${esc(t.name || t)}</span>`).join("")}</div>`; }
function kv(rows) { return `<table class="kv">${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join("")}</table>`; }
function chips(items, active, attr) { return `<div class="chip-row">${items.map(i => `<button class="chip ${i.id === active ? "active" : ""}" data-${attr}="${i.id}">${esc(i.name)}</button>`).join("")}</div>`; }
function wide(svg) { return `<div class="scroll-x">${svg}</div>`; }
/* "View in 3D": only shown when the topic names at least one 3D structure */
function view3dBtn(mod, topic) {
  const f = focusFor(mod, topic);
  return f && f.ids.length ? `<a class="btn ghost small view3d" href="#/3d/${mod}.${topic}">View in 3D</a>` : "";
}
function pageHead(kicker, title, lede) { return `<div class="page-head"><h1>${title}</h1><p class="lede">${lede}</p></div>`; } // kicker kept in calls, no longer shown
/* Atlas plate: wraps a diagram as a numbered figure. Labels inside a structure become numbered
   callouts with leader lines, listed in a key under the figure. */
function plate(svg, fig, caption) {
  return `<figure class="plate" data-fig="${fig}">${svg}<figcaption><b>Fig. ${fig}</b> ${caption}</figcaption><ol class="plate-key"></ol></figure>`;
}
/* Turns every diagram panel (.stage with a title and an SVG) into a numbered atlas figure:
   the title becomes a "Fig. <module>.<n>" caption under the diagram, and labels inside
   structures become numbered callouts (platify). Runs after every render (see the observer). */
function figures() {
  const mod = MODULES.find(m => m.id === (location.hash.split("/")[1] || "home"));
  const chap = mod && mod.num ? +mod.num : null;
  let n = 0;
  $$(".stage", view).forEach(st => {
    if (st.querySelector("figure.plate") || st.classList.contains("v3d-stage")) { if (st.querySelector("figure.plate")) n++; return; }
    const svg = st.querySelector("svg"); if (!svg) return;
    n++;
    let cap = st.querySelector(":scope > figcaption");
    const h3 = st.querySelector(":scope > .stage-title h3");
    if (!cap && h3) {
      st.classList.add("plate");
      cap = document.createElement("figcaption");
      cap.dataset.title = h3.textContent;
      h3.remove();
      let holder = svg; while (holder.parentElement !== st) holder = holder.parentElement;
      holder.after(cap);
      if (svg.querySelector("g.struct text")) { const ol = document.createElement("ol"); ol.className = "plate-key"; cap.after(ol); }
    }
    const html = `<b>Fig. ${chap ? chap + "." + n : n}</b> ${esc(cap ? cap.dataset.title : "")}`;
    if (cap && cap.innerHTML !== html) cap.innerHTML = html; // only on change: this runs from a MutationObserver
    if (st.querySelector(".plate-key") && !svg.dataset.plated) { svg.dataset.plated = "1"; platify(null, [st]); }
  });
}
function platify(root, els) { // els: containers to process (default: every figure.plate in root)
  (els || $$("figure.plate", root)).forEach(fig => {
    const svg = fig.querySelector("svg"), key = fig.querySelector(".plate-key"); if (!svg || !key) return;
    const NS = "http://www.w3.org/2000/svg"; let n = 0; const items = [];
    const ink = document.createElementNS(NS, "g"); ink.setAttribute("class", "plate-ink");
    svg.querySelectorAll("g.struct").forEach(g => {
      const texts = [...g.querySelectorAll("text")].filter(t => !t.closest("g.struct") || t.closest("g.struct") === g);
      if (!texts.length) return;
      const label = texts.map(t => t.textContent.trim()).join(" ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")");
      const tb = texts[0].getBBox();
      texts.forEach(t => t.style.display = "none");
      // nearest point on the structure's shapes to the label
      let best = null;
      g.querySelectorAll("path,line,circle,ellipse,rect,polygon,polyline").forEach(sh => {
        if (sh.closest("text")) return;
        const pts = [];
        if (sh.getTotalLength) { try { const L = sh.getTotalLength(); for (let i = 0; i <= 24; i++) { const p = sh.getPointAtLength(L * i / 24); pts.push([p.x, p.y]); } } catch (e) {} }
        if (!pts.length) { const b = sh.getBBox(); pts.push([b.x + b.width / 2, b.y + b.height / 2]); }
        pts.forEach(([x, y]) => { const d = (x - tb.x) ** 2 + (y - tb.y) ** 2; if (!best || d < best.d) best = { x, y, d }; });
      });
      n++;
      const r = Math.max(8, (svg.viewBox.baseVal.width || 700) * 0.017); // readable on a phone
      const cx = tb.x + r, cy = tb.y + tb.height / 2;
      const gg = document.createElementNS(NS, "g"); gg.setAttribute("class", "callout");
      if (best && best.d > 400) gg.innerHTML = `<path d="M${cx},${cy} L${best.x},${best.y}" class="leader"/><circle cx="${best.x}" cy="${best.y}" r="1.8" class="leader-dot"/>`;
      gg.innerHTML += `<circle cx="${cx}" cy="${cy}" r="${r}" class="num-bg"/><text x="${cx}" y="${cy + r * 0.45}" text-anchor="middle" class="num" style="font-size:${r * 1.25}px">${n}</text>`;
      g.appendChild(gg);
      items.push(label);
    });
    svg.appendChild(ink);
    key.innerHTML = items.map(t => `<li>${esc(t)}</li>`).join("");
  });
}
function bindMarks() {
  $$("[data-mark]", view).forEach(b => b.onclick = () => { toggleStudied(b.dataset.mark); const m = b.dataset.mark; b.classList.toggle("done", isStudied(m)); b.textContent = isStudied(m) ? "Studied (tap to undo)" : "Mark as studied"; toast(isStudied(m) ? "Marked as studied" : "Unmarked"); });
  $$("[data-quiztag]", view).forEach(b => b.onclick = () => { location.hash = "#/quiz/" + b.dataset.quiztag; });
}
function setCrumb(name, sub) { $("#crumb").innerHTML = esc(name) + (sub ? `<small>${esc(sub)}</small>` : ""); }

/* highlight helpers for plexus / maps */
function plexusClear() { $$("#plexus-svg .seg").forEach(g => g.classList.remove("lesion-site", "affected", "dimmed", "trace-on", "pulse")); }
function plexusDimExcept(ids) { $$("#plexus-svg .seg").forEach(g => { if (!ids.includes(g.dataset.seg)) g.classList.add("dimmed"); }); }
function zonesClear() { $$(".zone,.hzone").forEach(z => z.classList.remove("zone-loss", "zone-trace")); $$(".zone-lbl").forEach(l => l.classList.remove("show")); }
function zonesHighlight(ids, cls) {
  ids.forEach(id => {
    $$(`[data-zone="${id}"]`).forEach(z => z.classList.add(cls));
    $$(`[data-lbl="${id}"]`).forEach(l => { if (+l.getAttribute("x") > 0) l.classList.add("show"); });
  });
}
const LESION_FX = {
  erb: ["div-u-a", "div-u-p", "cord-lateral", "cord-posterior", "br-mc", "br-axillary", "br-radial", "br-median-lat", "br-suprascap"],
  klumpke: ["div-l-a", "div-l-p", "cord-medial", "cord-posterior", "br-ulnar", "br-median-med", "br-radial"],
  "post-cord": ["br-axillary", "br-radial"],
  "lat-cord": ["br-mc", "br-median-lat"],
  "med-cord": ["br-ulnar", "br-median-med"],
  "root-c5": ["trunk-upper", "div-u-a", "div-u-p", "cord-lateral", "cord-posterior", "br-mc", "br-axillary", "br-radial", "br-median-lat", "br-suprascap", "br-longthoracic"],
  "root-t1": ["trunk-lower", "div-l-a", "div-l-p", "cord-medial", "cord-posterior", "br-ulnar", "br-median-med", "br-radial"],
  "axillary-neck": ["br-axillary"], "radial-groove": ["br-radial"], pin: ["br-radial"],
  "median-prox": ["br-median-lat", "br-median-med"], cts: ["br-median-med"],
  "ulnar-elbow": ["br-ulnar"], guyon: ["br-ulnar"], "long-thoracic-l": ["br-longthoracic"],
  "suprascap-l": ["br-suprascap"], "mc-l": ["br-mc"]
};
Object.assign(LESION_FX, D.LESION_FX_LL || {});

/* ================= MODULE: HOME ================= */
function renderHome() {
  setCrumb("Contents");
  const q = QS(), ll = region === "ll";
  const rows = MODULES.filter(m => m.num).map(m => {
    const p = moduleProgress(m.id);
    return `<li class="toc-row" data-nav="${m.id}"><span class="toc-num">${+m.num}</span>
      <span class="toc-body"><a href="#/${m.id}" class="toc-title">${m.name}</a><span class="toc-desc">${(ll && MODULE_BLURB_LL[m.id]) || MODULE_BLURB[m.id]}</span></span>
      <span class="toc-prog" title="${p.done} of ${p.total} topics studied">${p.done}/${p.total}</span></li>`;
  }).join("");
  view.innerHTML = `
  <div class="toc">
    <h1>${REGIONS[region].name}</h1>
    <p class="toc-intro">Study notes, diagrams and self-tests for the ${ll ? "lower limb and lumbosacral plexus" : "upper limb and brachial plexus"}. You can change region in the menu.</p>
    ${!window.AL_APP && platform() !== "other" ? `<p class="get-banner"><a href="#/app" data-nav="app">Get the app</a> to study offline from an icon on your phone.</p>` : ""}
    <h2 class="toc-h">Contents</h2>
    <ol class="toc-list">${rows}</ol>
    <ul class="toc-extra">
      <li data-nav="3d"><a href="#/3d">3D atlas</a><span class="toc-desc">A model of the ${REGIONS[region].short} you can rotate, layer by layer.</span></li>
      <li data-nav="quiz"><a href="#/quiz">Quiz</a><span class="toc-desc">${D.QUESTIONS.length} questions.${q.sessions ? ` Best score so far ${q.best}%.` : ""}</span></li>
    </ul>
    <p class="toc-foot">${doneCount()} topics marked as studied in the ${REGIONS[region].short}.</p>
    ${weakTopicsHtml()}
  </div>`;
  const wb = $("#home-weak", view); if (wb) wb.onclick = () => { startQuiz("weak"); location.hash = "#/quiz"; };
  $$("[data-nav]", view).forEach(c => c.onclick = e => { e.preventDefault(); location.hash = "#/" + c.dataset.nav; });
}
const MODULE_BLURB = {
  spaces: "Axilla, quadrangular and triangular spaces, cubital and popliteal fossae: boundaries, contents and communications.",
  flow: "Scapular, elbow, knee, wrist & circle of Willis. Toggle occlusions and watch collaterals reverse.",
  dissect: "Take the axilla apart layer by layer, or cut the arm, forearm, thigh and leg in three planes.",
  nerves: "Follow each nerve from its roots to its targets on the plexus, with motor, sensory and fascial notes.",
  clinical: "Fractures, dislocations, entrapments, compartment syndromes & procedural landmarks.",
  embryo: "Limb development, ossification, haematopoiesis, arch derivatives, shunts & anomalies.",
  lesions: "Pick a lesion site to see the deformity, the paralysed muscles and the area of sensory loss.",
  vascular: "Epidural vs subdural vs SAH, Volkmann cascade, retroperitoneal bleeds & compression points."
};

const MODULE_BLURB_LL = {
  spaces: "Femoral triangle, adductor canal, sciatic foramina, popliteal fossa & tarsal tunnel.",
  flow: "Cruciate, trochanteric, knee & plantar networks. Toggle occlusions and watch collaterals reverse.",
  dissect: "Slice the thigh and leg in three planes, compartment by compartment.",
  nerves: "Follow each nerve from its roots to its targets on the lumbosacral plexus, with motor and sensory fields.",
  clinical: "Hip fractures, knee & ankle injuries, hernias, veins, compartments & procedural landmarks.",
  lesions: "Pick a lesion site to see the gait or deformity, the paralysed muscles and the area of sensory loss."
};

/* ================= MODULE: SPACES ================= */
let spaceSel = "axilla";
const SPACE_SVG = { axilla: () => SVG.axillaScene(), quadrangular: () => SVG.quadScene(), triangular: () => SVG.quadScene(), "tri-interval": () => SVG.quadScene(), cubital: () => SVG.cubitalScene(), popliteal: () => SVG.poplitealScene() };
function renderSpaces() {
  const s = D.SPACES.find(x => x.id === spaceSel) || D.SPACES[0];
  spaceSel = s.id;
  setCrumb("Spaces & Fossae", s.name);
  const hasRoof = s.id === "cubital" || s.id === "popliteal";
  view.innerHTML = pageHead("", "Spaces & Fossae", "Each space is a topic of its own: its boundaries, roof and floor, contents and communications, and why they matter clinically.") +
    chips(D.SPACES, spaceSel, "space") +
    `<div class="split">
      <div class="stage">
        <div id="space-stage">${plate((SPACE_SVG[s.id] || SVG.llScenes[s.id])(), "1." + (D.SPACES.indexOf(s) + 1), esc(s.name) + ". " + esc(s.sub))}</div>
        <div class="stage-controls">
          ${hasRoof ? `<label class="toggle-row"><input type="checkbox" id="roof-toggle" checked> Show roof</label><label class="toggle-row"><input type="checkbox" id="floor-toggle" checked> Show floor</label>` : ""}
          <span class="hint" id="space-caption">Tap a structure to highlight it.</span>
        </div>
        <div class="legend"><span><i style="background:var(--artery)"></i>artery</span><span><i style="background:var(--vein)"></i>vein</span><span><i style="background:var(--nerve)"></i>nerve</span><span><i style="background:var(--muscle)"></i>muscle</span><span><i style="background:var(--bone)"></i>bone</span><span><i style="background:var(--lymph)"></i>lymph</span></div>
      </div>
      <div class="panel">
        <h2>${s.name}</h2><div class="sub">${s.sub}</div>
        <p>${s.shape}</p>
        <h4>Boundaries</h4>${kv(s.boundaries)}
        <h4>Roof & floor</h4><p><b>Roof:</b> ${s.roof}</p><p style="margin-top:6px"><b>Floor:</b> ${s.floor}</p>
        <h4>Contents</h4>${tags(s.contents)}
        <div style="margin-top:8px">${s.contents.map(c => `<div class="small muted" style="padding:3px 0"><b style="color:var(--text)">${esc(c.name)}</b>: ${esc(c.note)}</div>`).join("")}</div>
        <h4>Communications</h4><ul class="tight">${s.communications.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        <h4>Clinical correlations</h4>${clinicalBoxes(s.clinical)}
        ${pearlBox(s.pearl)}
        ${view3dBtn("spaces", s.id)}${markBtn("spaces", s.id)}${quizBtn("spaces")}
      </div>
    </div>`;
  $$("[data-space]", view).forEach(c => c.onclick = () => { spaceSel = c.dataset.space; renderSpaces(); });
  const roof = $("#roof-toggle"), floor = $("#floor-toggle");
  const roofG = $("#cub-roof") || $("#pop-roof"), floorG = $("#cub-floor") || $("#pop-floor");
  if (roof && roofG) roof.onchange = () => roofG.style.display = roof.checked ? "" : "none";
  if (floor && floorG) floor.onchange = () => floorG.style.display = floor.checked ? "" : "none";
  platify(view);
  $$("#space-stage .hit").forEach(g => g.onclick = () => {
    $$("#space-stage .hit").forEach(x => x.classList.remove("selected"));
    g.classList.add("selected");
    const name = g.dataset.struct || g.dataset.part || "";
    const st = D.DISSECTION_STRUCTURES.find(x => x.id === name);
    $("#space-caption").textContent = st ? st.name + ": " + st.brief : "Highlighted: " + name.replace(/-/g, " ");
  });
  bindMarks();
}

/* ================= MODULE: FLOW ================= */
let flowSel = "scapular", flowScenario = "normal";
function renderFlow() {
  const a = D.ANASTOMOSES.find(x => x.id === flowSel) || D.ANASTOMOSES[0];
  flowSel = a.id;
  if (!a.scenarios.find(s => s.id === flowScenario)) flowScenario = "normal";
  setCrumb("Flow & Anastomoses", a.name);
  view.innerHTML = pageHead("", "Flow & Anastomoses", "Pick a network, then block a vessel to see which collateral routes reverse and keep the territory supplied.") +
    chips(D.ANASTOMOSES, flowSel, "flow") +
    `<div class="split">
      <div class="stage"><div class="stage-title"><h3>${a.name}</h3></div>
        <div id="flow-stage">${SVG.networks[a.id]()}</div>
        <div class="stage-controls" id="scenario-btns">${a.scenarios.map(s => `<button class="chip ${s.id === flowScenario ? "active" : ""}" data-scen="${s.id}">${esc(s.label)}</button>`).join("")}</div>
        <div class="legend"><span><i style="background:var(--artery)"></i>antegrade flow</span><span><i style="background:var(--green)"></i>collateral / reversed</span><span><i style="background:#4b5b78"></i>occluded</span><span class="muted">dashes animate in flow direction</span></div>
      </div>
      <div class="panel">
        <h2>${a.name}</h2><div class="sub">${a.region}</div>
        <p>${a.intro}</p>
        <h4>Contributing vessels</h4>${kv(a.contributors.map(c => [c.v, `<b>${esc(c.o)}</b><br><span class="muted small">${esc(c.t)}</span>`]))}
        <h4>Branching hierarchy</h4><p>${a.hierarchy}</p>
        <h4>Scenario</h4><div id="scen-desc"></div>
        <h4>Clinical correlations</h4>${clinicalBoxes(a.clinical)}
        ${view3dBtn("flow", a.id)}${markBtn("flow", a.id)}${quizBtn("flow")}
      </div>
    </div>`;
  $$("[data-flow]", view).forEach(c => c.onclick = () => { flowSel = c.dataset.flow; flowScenario = "normal"; renderFlow(); });
  $$("[data-scen]", view).forEach(b => b.onclick = () => { flowScenario = b.dataset.scen; applyScenario(a); $$("[data-scen]", view).forEach(x => x.classList.toggle("active", x.dataset.scen === flowScenario)); });
  applyScenario(a);
  bindMarks();
}
function applyScenario(a) {
  const sc = a.scenarios.find(s => s.id === flowScenario) || a.scenarios[0];
  $$("#flow-stage .vessel-g").forEach(g => {
    const id = g.dataset.edge, v = $(".vessel", g);
    v.classList.remove("occluded", "rev", "collat");
    if (sc.occluded.includes(id)) v.classList.add("occluded");
    if (sc.reversed.includes(id)) v.classList.add("rev");
    if (sc.collateral.includes(id)) v.classList.add("collat");
  });
  $$("#flow-stage .xmark").forEach(x => x.style.display = sc.occluded.includes(x.dataset.xfor) ? "" : "none");
  $("#scen-desc").innerHTML = `<p>${sc.desc}</p>` + (sc.outcome ? `<div class="${sc.id === "acute" || sc.id === "rmca" || sc.id === "basilar" ? "warn-box" : "pearl"}"><b>${sc.id === "acute" || sc.id === "rmca" || sc.id === "basilar" ? "Danger." : "Outcome."}</b> ${sc.outcome}</div>` : "");
}

/* ================= MODULE: DISSECTION ================= */
let dissectMode = "layers", xsLevel = "arm", xsPlane = "axial";
let layerState = {}; // structId -> bool visible
function renderDissect() {
  setCrumb("Dissection & Cross-sections");
  const ll = region === "ll";
  if (ll) dissectMode = "sections"; // the layer dissection is the axilla (upper limb)
  view.innerHTML = pageHead("", ll ? "Cross-sections" : "Dissection & Cross-sections", ll ? "Axial, sagittal and coronal sections of the thigh and leg." : "Take the axilla apart one structure at a time, or look at axial, sagittal and coronal sections of the limbs.") +
    `<div class="seg" id="dissect-seg"${ll ? " hidden" : ""}><button data-dm="layers" class="${dissectMode === "layers" ? "active" : ""}">Layer dissection</button><button data-dm="sections" class="${dissectMode === "sections" ? "active" : ""}">Cross-sections</button></div>
    <div id="dissect-body"></div>`;
  $$("#dissect-seg button").forEach(b => b.onclick = () => { dissectMode = b.dataset.dm; renderDissect(); });
  if (dissectMode === "layers") renderLayers(); else renderSections();
}
function renderLayers() {
  D.DISSECTION_STRUCTURES.forEach(s => { if (!(s.id in layerState)) layerState[s.id] = true; });
  const groups = D.DISSECTION_LAYERS.map(L => {
    const items = D.DISSECTION_STRUCTURES.filter(s => s.layer === L.id);
    if (!items.length) return "";
    return `<div class="layer-group"><div class="lg-title">Layer ${L.id} · ${L.name}</div>${items.map(s => `<label class="layer-item"><input type="checkbox" data-layerstruct="${s.id}" ${layerState[s.id] ? "checked" : ""}><span class="sw" style="background:${s.color}"></span>${esc(s.name)}</label>`).join("")}</div>`;
  }).join("");
  $("#dissect-body").innerHTML = `<div class="split">
    <div class="stage"><div class="stage-title"><h3>Anterior shoulder and axilla, layer by layer</h3></div>
      <div id="layer-stage">${SVG.axillaScene()}</div>
      <div class="stage-controls" style="flex-direction:column;align-items:stretch">
        <label class="small muted">Depth (hides the layers above): <span id="peel-val">0</span></label>
        <input type="range" id="peel" min="0" max="7" value="0">
        <div class="hint" id="layer-caption">Switch structures on and off, or drag the slider. Tap a structure for details.</div>
      </div>
    </div>
    <div class="panel"><h2>Layers</h2><div class="sub">Hide or show each structure, or use the slider to remove whole layers.</div>
      <div id="layer-list">${groups}</div>
      <div id="struct-info"></div>
      ${markBtn("dissect", "dissection")}${quizBtn("dissect")}
    </div></div>`;
  const applyVis = () => { $$("#layer-stage .struct").forEach(g => { const id = g.dataset.struct; g.classList.toggle("faded", layerState[id] === false); }); };
  $$("[data-layerstruct]", view).forEach(cb => cb.onchange = () => { layerState[cb.dataset.layerstruct] = cb.checked; applyVis(); });
  $("#peel").oninput = e => {
    const depth = +e.target.value; $("#peel-val").textContent = depth;
    D.DISSECTION_STRUCTURES.forEach(s => { layerState[s.id] = s.layer > depth; });
    $$("[data-layerstruct]", view).forEach(cb => cb.checked = layerState[cb.dataset.layerstruct]);
    applyVis();
  };
  $$("#layer-stage .struct").forEach(g => g.onclick = () => {
    $$("#layer-stage .struct").forEach(x => x.classList.remove("selected")); g.classList.add("selected");
    const s = D.DISSECTION_STRUCTURES.find(x => x.id === g.dataset.struct);
    if (s) $("#struct-info").innerHTML = `<h4>${esc(s.name)}</h4><p>${esc(s.brief)}</p><p class="small muted" style="margin-top:6px"><b>Relations:</b> ${esc(s.relations)}</p><div class="clinical-box"><div class="cb-title">Clinical</div>${esc(s.clinical)}</div>`;
  });
  applyVis(); bindMarks();
}
function renderSections() {
  const lvl = D.CROSSSECTIONS.find(c => c.id === xsLevel) || D.CROSSSECTIONS[0];
  xsLevel = lvl.id;
  $("#dissect-body").innerHTML =
    chips(D.CROSSSECTIONS, xsLevel, "xslevel") +
    `<div class="split"><div class="stage"><div class="stage-title"><h3>${lvl.name}</h3>
      <div class="seg" id="plane-seg">${["axial", "sagittal", "coronal"].map(p => `<button data-plane="${p}" class="${xsPlane === p ? "active" : ""}">${p}</button>`).join("")}</div></div>
      <div id="xs-stage">${xsPlane === "axial" ? SVG.crossSection(xsLevel) : SVG.planeView(xsLevel, xsPlane)}</div>
      <div class="legend"><span><i style="background:var(--artery)"></i>artery</span><span><i style="background:var(--vein)"></i>vein</span><span><i style="background:var(--nerve)"></i>nerve</span><span><i style="background:var(--muscle)"></i>muscle</span><span><i style="background:var(--bone)"></i>bone</span><span><i style="background:var(--fascia)"></i>fascia / septa</span></div>
    </div>
    <div class="panel"><h2>${lvl.name}</h2><div class="sub">${lvl.limb} · ${xsPlane} plane</div>
      <p>${lvl.intro}</p>
      <h4>${xsPlane === "axial" ? "Compartments (click)" : "What this plane shows"}</h4>
      <div id="comp-info">${xsPlane === "axial" ? lvl.compartments.map(c => `<details class="acc" data-compacc="${c.id}"><summary>${esc(c.name)}</summary><div class="acc-body"><b>Muscles:</b> ${esc(c.muscles)}<br><b>Nerve:</b> ${esc(c.nerve)}<br><b>Vessels:</b> ${esc(c.vessels)}<div class="clinical-box"><div class="cb-title">Clinical</div>${esc(c.clinical)}</div></div></details>`).join("") : `<p>${lvl.planes[xsPlane]}</p>`}</div>
      ${markBtn("dissect", xsLevel)}${quizBtn("dissect")}
    </div></div>`;
  $$("[data-xslevel]", view).forEach(c => c.onclick = () => { xsLevel = c.dataset.xslevel; renderSections(); });
  $$("#plane-seg button").forEach(b => b.onclick = () => { xsPlane = b.dataset.plane; renderSections(); });
  $$("#xs-stage [data-comp]").forEach(p => p.onclick = () => {
    $$("#xs-stage [data-comp]").forEach(x => x.style.opacity = ""); p.style.opacity = ".95";
    const acc = $(`[data-compacc="${p.dataset.comp}"]`, view); if (acc) { acc.open = true; acc.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  });
  $$("#xs-stage [data-nv]").forEach(g => g.onclick = () => toast(g.dataset.nv));
  bindMarks();
}

/* ================= MODULE: NERVES ================= */
let nerveSel = "median";
function renderNerves() {
  const n = D.NERVES.find(x => x.id === nerveSel) || D.NERVES[0];
  nerveSel = n.id;
  const ll = region === "ll";
  setCrumb("Fascia & Nerve Tracing", n.name);
  view.innerHTML = pageHead("", "Fascia & Nerve Tracing", "Follow a nerve from its roots, through the spaces and compartments it crosses, to the muscles and skin it supplies.") +
    chips(D.NERVES, nerveSel, "nerve") +
    `<div class="split">
      <div>
        <div class="stage"><div class="stage-title"><h3>${ll ? "Lumbosacral" : "Brachial"} plexus with the ${n.name.toLowerCase()} nerve traced</h3></div><div id="nerve-plexus">${wide(ll ? SVG.llPlexus() : SVG.plexus())}</div>
          <div class="legend"><span><i style="background:var(--nerve)"></i>anterior division</span><span><i style="background:var(--nerve-d)"></i>posterior division</span><span class="muted">outlined = traced pathway</span></div></div>
        ${ll ? `<div class="stage mt"><div class="stage-title"><h3>Sensory fields of the lower limb</h3></div>${wide(SVG.llSensory())}</div>` : `<div class="stage mt"><div class="stage-title"><h3>Sensory fields of the upper limb</h3></div>${wide(SVG.sensoryMaps())}</div>
        <div class="stage mt"><div class="stage-title"><h3>Sensory fields of the hand</h3></div>${wide(SVG.handMaps())}</div>`}
      </div>
      <div class="panel">
        <h2>${n.name} nerve</h2><div class="sub">${n.roots} · ${n.cord}</div>
        <h4>End-to-end course</h4><div class="step-list">${n.course.map(c => `<div class="step"><div><span class="where">${esc(c.where)}</span>${esc(c.d)}</div></div>`).join("")}</div>
        <h4>Motor supply</h4><ul class="tight">${n.motor.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
        <h4>Sensory supply</h4><ul class="tight">${n.sensory.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
        <h4>Lesion highlights</h4>${n.lesions.map(l => `<div class="warn-box">${esc(l)}</div>`).join("")}
        ${pearlBox(n.pearl)}
        <div class="pearl"><b>Fascial context.</b> Nerves run in fascial planes and compartments. See <a href="#/dissect">Dissection & Sections</a> for the septa, sheaths and retinacula that guide (and trap) them.</div>
        ${view3dBtn("nerves", n.id)}${markBtn("nerves", n.id)}${quizBtn("nerves")}
      </div>
    </div>`;
  $$("[data-nerve]", view).forEach(c => c.onclick = () => { nerveSel = c.dataset.nerve; renderNerves(); });
  plexusClear(); zonesClear();
  plexusDimExcept(n.path);
  n.path.forEach(id => { const g = $(`#plexus-svg .seg[data-seg="${id}"]`); if (g) { g.classList.remove("dimmed"); g.classList.add("trace-on"); } });
  zonesHighlight(n.zones, "zone-trace");
  $$("#nerve-plexus .seg").forEach(g => g.onclick = () => {
    const seg = g.dataset.seg;
    const match = D.NERVES.find(x => x.path[x.path.length - 1] === seg) || D.NERVES.find(x => x.path.includes(seg) && (seg.startsWith("br-") || seg.startsWith("cord-")));
    if (match) { nerveSel = match.id; renderNerves(); return; }
    const via = D.NERVES.filter(x => x.path.includes(seg)).map(x => x.name);
    if (via.length) toast("Carries fibres to: " + via.join(", ") + ". Tap a nerve below to trace it.");
  });
  bindMarks();
}

/* ================= MODULE: CLINICAL ================= */
let clinCat = "All", clinSel = null, clinMode = "scenarios";
function renderClinical() {
  setCrumb("Clinical Correlations");
  view.innerHTML = pageHead("", "Clinical Correlations & Landmarks", "Common clinical cases explained through the anatomy, and the surface landmarks used for procedures.") +
    `<div class="seg" id="clin-seg"><button data-cm="scenarios" class="${clinMode === "scenarios" ? "active" : ""}">Clinical scenarios</button><button data-cm="landmarks" class="${clinMode === "landmarks" ? "active" : ""}">Procedures & landmarks</button></div><div id="clin-body"></div>`;
  $$("#clin-seg button").forEach(b => b.onclick = () => { clinMode = b.dataset.cm; renderClinical(); });
  if (clinMode === "scenarios") renderClinCards(); else renderLandmarks();
}
function renderClinCards() {
  const cats = ["All"].concat([...new Set(D.CLINICAL.map(c => c.cat))]);
  const list = D.CLINICAL.filter(c => clinCat === "All" || c.cat === clinCat);
  $("#clin-body").innerHTML = `<div class="chip-row">${cats.map(c => `<button class="chip ${c === clinCat ? "active" : ""}" data-clincat="${c}">${c}</button>`).join("")}</div>
    <div class="split"><div class="grid c2" id="clin-grid">${list.map(c => `<div class="card ${clinSel === c.id ? "active" : ""}" data-clin="${c.id}">${isStudied("clinical:" + c.id) ? '<span class="studied-badge"></span>' : ""}<div class="c-cat">${esc(c.cat)} · ${esc(c.region)}</div><h3>${esc(c.title)}</h3><p>${esc(c.anatomy)}</p></div>`).join("")}</div>
    <div class="panel" id="clin-detail">${clinSel ? clinDetail(D.CLINICAL.find(c => c.id === clinSel)) : '<h2>Pick a case</h2><p class="hint">Tap a case to see the anatomy, how it presents and an exam note.</p>'}</div></div>`;
  $$("[data-clincat]", view).forEach(c => c.onclick = () => { clinCat = c.dataset.clincat; renderClinCards(); });
  $$("[data-clin]", view).forEach(c => c.onclick = () => { clinSel = c.dataset.clin; renderClinCards(); });
  bindMarks();
}
function clinDetail(c) {
  if (!c) return "";
  return `<h2>${esc(c.title)}</h2><div class="sub">${esc(c.cat)} · ${esc(c.region)}</div>
    <h4>Anatomy at risk</h4><p>${esc(c.anatomy)}</p>
    <h4>Presentation</h4><p>${esc(c.presentation)}</p>
    <div class="pearl"><b>Exam note.</b> ${esc(c.pearl)}</div>
    ${markBtn("clinical", c.id)}${quizBtn("clinical")}`;
}
function renderLandmarks() {
  $("#clin-body").innerHTML = `<div class="split">
    <div class="stage"><div class="stage-title"><h3>Surface landmarks (tap a point)</h3>
      <div class="seg" id="lm-seg"><button data-lm="proc" class="active">Procedures</button><button data-lm="pulse">Pulse / compression</button></div></div>
      <div id="lm-stage">${SVG.bodyMap()}</div></div>
    <div class="panel" id="lm-info"><h2>Procedures and landmarks</h2><p class="hint">Tap a point on the body map. Switch to pulse and compression points for bleeding control.</p><div id="lm-list"></div></div></div>`;
  const draw = kind => {
    const pts = kind === "proc" ? D.PROCEDURES : D.PULSE_POINTS;
    const g = $("#body-points"); g.innerHTML = pts.map(p => `<g class="pt" data-pt="${p.id}"><circle class="ring" cx="${p.x}" cy="${p.y}" r="10"/><circle class="core" cx="${p.x}" cy="${p.y}" r="5.5"/></g>`).join("");
    $("#lm-list").innerHTML = pts.map(p => `<details class="acc" data-lmacc="${p.id}"><summary>${esc(p.name)}</summary><div class="acc-body"><b>Where:</b> ${esc(p.where)}${p.against ? `<br><b>Compress against:</b> ${esc(p.against)}` : ""}<br><span class="muted">${esc(p.note)}</span></div></details>`).join("");
    $$("#lm-stage .pt").forEach(el => el.onclick = () => {
      $$("#lm-stage .pt").forEach(x => x.classList.remove("active")); el.classList.add("active");
      const acc = $(`[data-lmacc="${el.dataset.pt}"]`, view); if (acc) { acc.open = true; acc.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    });
  };
  draw("proc");
  $$("#lm-seg button").forEach(b => b.onclick = () => { $$("#lm-seg button").forEach(x => x.classList.remove("active")); b.classList.add("active"); draw(b.dataset.lm); });
}

/* ================= MODULE: EMBRYO ================= */
function renderEmbryo() {
  setCrumb("Embryology & Anomalies");
  const E = D.EMBRYO, ll = region === "ll";
  const anomalies = E.anomalies.filter(a => { const r = a.rg || "ul"; return r === "both" || r === region; });
  view.innerHTML = pageHead("", "Embryology & Congenital Anomalies", "Limb development, ossification, blood formation, aortic arch derivatives and fetal shunts, each with the anomalies that follow when it goes wrong.") +
  `<div class="two-col">
    <div class="card static"><h3>Limb development timeline</h3><div class="timeline mt">${E.limbTimeline.map(t => `<div class="tl-item"><div class="tl-when">${esc(t.when)}</div><h3>${esc(t.title)}</h3><p>${esc(t.d)}</p><div class="warn-box" style="margin-top:6px"><b>Anomaly:</b> ${esc(t.anomaly)}</div></div>`).join("")}</div>${markBtn("embryo", "limb-dev")}</div>
    <div>
      <div class="card static"><h3>Haematopoiesis sites</h3><div class="mt">${E.hematopoiesis.map(h => `<div style="margin-bottom:10px"><div class="small"><b>${esc(h.stage)}</b> <span class="muted">· ${esc(h.span)}</span></div><div class="bar" style="margin:4px 0"><div style="width:${h.share}%"></div></div><p class="small muted">${esc(h.d)}</p></div>`).join("")}</div><div class="pearl"><b>Mnemonic:</b> “Young Liver Synthesizes Blood”: Yolk sac → Liver → Spleen → Bone marrow.</div>${markBtn("embryo", "hematopoiesis")}</div>
      <div class="card static mt"><h3>Ossification</h3><ul class="tight mt">${E.ossification.map(o => `<li>${esc(o)}</li>`).join("")}</ul>${markBtn("embryo", "ossification")}</div>
    </div>
  </div>
  ${ll && E.llDev ? `<div class="card static mt"><h3>${esc(E.llDev.title)}</h3><ul class="tight mt">${E.llDev.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul><div class="pearl">${esc(E.llDev.pearl)}</div>${markBtn("embryo", "ll-dev")}</div>` : ""}
  <div class="two-col mt">
    <div class="card static"><h3>Aortic arch derivatives</h3>${kv(E.archDerivatives)}<div class="pearl">${E.archPearl}</div>${markBtn("embryo", "arches")}</div>
    <div class="card static"><h3>Fetal shunts & remnants</h3>${kv(E.shunts.map(s => [s[0], `${esc(s[1])}<br><span class="muted small">→ ${esc(s[2])}</span>`]))}<div class="pearl"><b>Vasculogenesis vs angiogenesis.</b> ${esc(E.vasculo)}</div>${markBtn("embryo", "shunts")}</div>
  </div>
  <h4 class="sec-h">Congenital anomalies</h4>
  <div class="grid c3">${anomalies.map(a => `<details class="acc card static" style="padding:0"><summary style="padding:14px 16px">${esc(a.name)} <span class="tag" style="margin-left:auto">${esc(a.tag)}</span></summary><div class="acc-body"><b>Mechanism:</b> ${esc(a.mech)}<br><br>${esc(a.facts)}</div></details>`).join("")}</div>
  <div style="max-width:340px">${markBtn("embryo", "anomalies")}${quizBtn("embryo")}</div>`;
  bindMarks();
}

/* ================= MODULE: LESIONS ================= */
let lesionSel = "erb";
function renderLesions() {
  const L = D.LESIONS.find(x => x.id === lesionSel) || D.LESIONS[0];
  lesionSel = L.id;
  const ll = region === "ll";
  setCrumb("Nerve Lesion Simulator", L.name);
  const presets = ["erb", "klumpke", "post-cord", "radial-groove", "cts", "ulnar-elbow", "guyon", "common-fibular"];
  view.innerHTML = pageHead("", "Nerve Lesions", "Pick a lesion, or tap a root, trunk, cord or branch on the plexus, to see the deformity, the paralysed muscles, what is spared and where sensation is lost.") +
    `<div class="chip-row">${D.LESIONS.map(l => `<button class="chip ${l.id === lesionSel ? "active" : ""}" data-lesion="${l.id}">${esc(l.name)}</button>`).join("")}</div>
    <div class="split">
      <div>
        <div class="stage"><div class="stage-title"><h3>Lesion site and what lies downstream</h3></div><div id="lesion-plexus">${wide(ll ? SVG.llPlexus() : SVG.plexus())}</div>
          <div class="legend"><span><i style="background:var(--red)"></i>lesion site (pulsing)</span><span><i style="background:var(--artery)"></i>affected downstream</span><span class="muted">dimmed = spared</span></div></div>
        <div class="stage mt"><div class="stage-title"><h3>${L.deformity.name}</h3></div>${SVG.deformity(L.deformity.id)}<p class="small muted" style="margin-top:6px">${esc(L.deformity.desc)}</p></div>
        ${ll ? `<div class="stage mt"><div class="stage-title"><h3>Sensory loss in the lower limb</h3></div>${wide(SVG.llSensory())}</div>` : `<div class="stage mt"><div class="stage-title"><h3>Sensory loss in the upper limb</h3></div>${wide(SVG.sensoryMaps())}</div>
        <div class="stage mt"><div class="stage-title"><h3>Sensory loss in the hand</h3></div>${wide(SVG.handMaps())}</div>`}
      </div>
      <div class="panel">
        <h2>${L.name}</h2><div class="sub">${L.siteLabel}</div>
        <h4>Mechanism</h4><p>${esc(L.mechanism)}</p>
        <h4>Nerves affected</h4>${tags(L.nerves.map(n => ({ name: n, type: "nerve" })))}
        <h4>Motor fallout</h4>${kv(L.motor.map(m => [m[0], esc(m[1])]))}
        <div class="pearl"><b>Spared / key nuance.</b> ${esc(L.spared)}</div>
        <h4>Classic signs</h4><ul class="tight">${L.signs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        <h4>Sensory loss zones</h4>${L.zones.length ? tags(L.zones.map(z => ({ name: D.SENSORY_ZONES[z] || z }))) : '<p class="hint">No cutaneous sensory loss (pure motor nerve).</p>'}
        ${pearlBox(L.pearl)}
        ${view3dBtn("lesions", L.id)}${markBtn("lesions", L.id)}${quizBtn("lesions")}
      </div>
    </div>`;
  $$("[data-lesion]", view).forEach(c => c.onclick = () => { lesionSel = c.dataset.lesion; renderLesions(); });
  plexusClear(); zonesClear();
  const fx = LESION_FX[L.id] || [];
  if (L.site === "peripheral") { plexusDimExcept([]); }
  else {
    const site = $(`#plexus-svg .seg[data-seg="${L.site}"]`); if (site) { site.classList.add("lesion-site", "pulse"); }
    fx.forEach(id => { const g = $(`#plexus-svg .seg[data-seg="${id}"]`); if (g) g.classList.add("affected"); });
    plexusDimExcept([L.site].concat(fx));
    if (site) site.classList.remove("dimmed");
  }
  zonesHighlight(L.zones, "zone-loss");
  $$("#lesion-plexus .seg").forEach(g => g.onclick = () => {
    const seg = g.dataset.seg;
    const match = D.LESIONS.find(l => l.site === seg);
    if (match) { lesionSel = match.id; renderLesions(); } else toast("No lesion is set up for this spot. Try a highlighted site or one of the lesions above.");
  });
  bindMarks();
}

/* ================= MODULE: VASCULAR ================= */
let vascMode = "cranial", vascBleed = "epidural";
function renderVascular() {
  setCrumb("Vascular Injury & Bleeding");
  const modes = [["cranial", "Intracranial"], ["compartment", "Compartment / Volkmann"], ["retroperitoneal", "Retroperitoneal"], ["ischemia", "Ischaemia"], ["compression", "Compression points"]];
  view.innerHTML = pageHead("", "Vascular Injury & Bleeding", "How fascial planes hold or channel bleeding, what a blocked artery cuts off, and where to press to stop haemorrhage.") +
    `<div class="chip-row">${modes.map(m => `<button class="chip ${m[0] === vascMode ? "active" : ""}" data-vm="${m[0]}">${m[1]}</button>`).join("")}</div><div id="vasc-body"></div>`;
  $$("[data-vm]", view).forEach(b => b.onclick = () => { vascMode = b.dataset.vm; renderVascular(); });
  ({ cranial: vCranial, compartment: vCompartment, retroperitoneal: vRetro, ischemia: vIschemia, compression: vCompression })[vascMode]();
}
function vCranial() {
  const V = D.VASCULAR.cranial;
  $("#vasc-body").innerHTML = `<div class="split">
    <div class="stage"><div class="stage-title"><h3>Skull and meninges, coronal section</h3></div>${SVG.skull()}
      <div class="stage-controls">${V.map(b => `<button class="chip ${b.id === vascBleed ? "active" : ""}" data-bleed="${b.id}">${esc(b.name)}</button>`).join("")}</div></div>
    <div class="panel" id="bleed-info"></div></div>`;
  const show = id => {
    vascBleed = id; const b = V.find(x => x.id === id);
    ["epidural", "subdural", "sah"].forEach(k => { const g = $("#bleed-" + k); if (g) g.style.opacity = k === id ? "1" : "0"; });
    $$("[data-bleed]", view).forEach(x => x.classList.toggle("active", x.dataset.bleed === id));
    $("#bleed-info").innerHTML = `<h2 style="border-left:3px solid ${b.color};padding-left:10px">${esc(b.name)}</h2>
      <h4>Bleeding source</h4><p>${esc(b.vessel)}</p>
      <h4>Site / mechanism</h4><p>${esc(b.site)}</p>
      <h4>Shape on CT</h4><p>${esc(b.shape)}</p>
      <h4>Clinical story</h4><p>${esc(b.story)}</p>
      <div class="pearl"><b>Exam note.</b> ${esc(b.pearl)}</div>
      ${markBtn("vascular", "cranial")}${quizBtn("vascular")}`;
    bindMarks();
  };
  $$("[data-bleed]", view).forEach(b => b.onclick = () => show(b.dataset.bleed));
  $$("[data-bleed-src]", view).forEach(g => g.onclick = () => show(g.dataset.bleedSrc));
  show(vascBleed);
}
function vCompartment() {
  const C = D.VASCULAR.compartmentStory;
  $("#vasc-body").innerHTML = `<div class="split">
    <div class="stage"><div class="stage-title"><h3>Forearm cross-section: the volar compartment at risk</h3></div>${SVG.crossSection("forearm")}
      <div class="legend"><span class="muted">The deep flexors (FDP/FPL) against the interosseous membrane die first.</span></div></div>
    <div class="panel"><h2>${esc(C.title)}</h2><div class="step-list mt">${C.steps.map(s => `<div class="step"><div>${esc(s)}</div></div>`).join("")}</div>
      <div class="warn-box"><b>${esc(C.pearl)}</b></div>
      ${markBtn("vascular", "compartment")}${quizBtn("vascular")}</div></div>`;
  const ant = $('#xs-stage [data-comp="fa-ant"]') || $('[data-comp="fa-ant"]'); if (ant) ant.style.opacity = ".95";
  bindMarks();
}
function vRetro() {
  const R = D.VASCULAR.retroperitoneal;
  $("#vasc-body").innerHTML = `<div class="split"><div class="stage"><div class="stage-title"><h3>Where blood hides</h3></div>
    <svg viewBox="0 0 400 360"><style>.t{fill:#93a5c4;font-size:12px}</style>
    <path d="M80,40 C60,120 60,240 80,320 L320,320 C340,240 340,120 320,40 Z" fill="#1a2740" stroke="#3a4f78" stroke-width="2"/>
    <path d="M120,80 C100,160 100,240 120,300 L280,300 C300,240 300,160 280,80 Z" fill="#f87171" opacity=".18"/>
    <ellipse cx="200" cy="190" rx="60" ry="80" fill="#f87171" opacity=".3"/>
    <text x="200" y="190" text-anchor="middle" class="t">retroperitoneal space</text>
    <text x="200" y="210" text-anchor="middle" class="t">(AAA / pelvic fracture / psoas)</text>
    <text x="200" y="345" text-anchor="middle" class="t">Litres can collect before tamponade; FAST may miss it</text></svg></div>
    <div class="panel"><h2>${esc(R.title)}</h2><p>${esc(R.d)}</p><h4>Signs</h4><ul class="tight">${R.signs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="pearl"><b>Exam note.</b> ${esc(R.pearl)}</div>${markBtn("vascular", "retroperitoneal")}${quizBtn("vascular")}</div></div>`;
  bindMarks();
}
function vIschemia() {
  $("#vasc-body").innerHTML = `<div class="grid c2">${D.VASCULAR.ischemia.filter(i => { const r = i.rg || "ul"; return r === "both" || r === region; }).map(i => `<div class="card" data-isch="${i.link}"><div class="c-cat">Ischaemia scenario</div><h3>${esc(i.name)}</h3><p>${esc(i.d)}</p><p class="small" style="margin-top:8px;color:var(--accent)">→ Open in Flow module to see collaterals</p></div>`).join("")}</div>
    <div style="max-width:340px;margin-top:14px">${markBtn("vascular", "ischemia")}${quizBtn("vascular")}</div>`;
  $$("[data-isch]", view).forEach(c => c.onclick = () => { flowSel = c.dataset.isch; flowScenario = "normal"; location.hash = "#/flow"; });
  bindMarks();
}
function vCompression() {
  $("#vasc-body").innerHTML = `<div class="split">
    <div class="stage"><div class="stage-title"><h3>Compression points for bleeding control (tap a point)</h3></div><div id="comp-stage">${SVG.bodyMap()}</div></div>
    <div class="panel" id="comp-info"><h2>Haemorrhage control</h2><p class="hint">Tap a point to see where to press and which bone to press against.</p><div id="comp-list"></div>${markBtn("vascular", "compression")}${quizBtn("vascular")}</div></div>`;
  const g = $("#body-points"); g.innerHTML = D.PULSE_POINTS.map(p => `<g class="pt" data-pt="${p.id}"><circle class="ring" cx="${p.x}" cy="${p.y}" r="10"/><circle class="core" cx="${p.x}" cy="${p.y}" r="5.5"/></g>`).join("");
  $("#comp-list").innerHTML = D.PULSE_POINTS.map(p => `<details class="acc" data-cacc="${p.id}"><summary>${esc(p.name)}</summary><div class="acc-body"><b>Where:</b> ${esc(p.where)}<br><b>Against:</b> ${esc(p.against)}<br><span class="muted">${esc(p.note)}</span></div></details>`).join("");
  $$("#comp-stage .pt").forEach(el => el.onclick = () => { $$("#comp-stage .pt").forEach(x => x.classList.remove("active")); el.classList.add("active"); const a = $(`[data-cacc="${el.dataset.pt}"]`, view); if (a) { a.open = true; a.scrollIntoView({ behavior: "smooth", block: "nearest" }); } });
  bindMarks();
}

function weakTopicsHtml() {
  const rows = topicStats().filter(t => t.seen >= 3).sort((a, b) => a.acc - b.acc).slice(0, 4);
  const due = dueCount();
  if (!rows.length) return `<div class="weak-box"><h3>Weakest topics</h3><p class="small muted">Answer a few quiz questions and your weakest topics will show up here.</p></div>`;
  return `<div class="weak-box"><h3>Weakest topics</h3>
    ${rows.map(t => `<a class="weak-row" href="${t.href}"><span>${esc(t.name)}</span><span class="weak-bar"><i style="width:${t.acc}%"></i></span><b>${t.acc}%</b></a>`).join("")}
    <p class="small muted">Accuracy across every answer you've given in that topic.</p>
    <button class="btn accent" id="home-weak">Review weak topics${due ? ` · ${due} due` : ""}</button></div>`;
}

/* ================= MODULE: QUIZ ================= */
let quiz = null;
function renderQuiz(tag) {
  setCrumb("Quiz");
  if (quiz && quiz.active) return renderQuizQuestion();
  const tags = D.QUIZ_TAGS;
  const sel = tag || "all";
  view.innerHTML = `<div class="quiz-wrap">
    ${pageHead("", "Quiz", "Each answer is explained straight away. Scores are saved on this device. Pick a topic or take a mixed set.")}
    <div class="quiz-card">
      <div class="chip-row">${tags.map(t => `<button class="chip ${t.id === sel ? "active" : ""}" data-qtag="${t.id}">${t.name}</button>`).join("")}</div>
      <div class="stat-row"><div class="stat"><div class="v">${QS().best}%</div><div class="l">Best score</div></div><div class="stat"><div class="v">${QS().sessions}</div><div class="l">Sessions</div></div><div class="stat"><div class="v">${D.QUESTIONS.filter(q => sel === "all" || q.tag === sel).length}</div><div class="l">Available questions</div></div></div>
      <button class="btn accent" id="quiz-start" style="width:100%;justify-content:center;padding:13px">Start 10-question session</button>
      <button class="btn" id="quiz-weak" style="width:100%;justify-content:center;padding:13px;margin-top:10px">Review weak topics${dueCount() ? ` · ${dueCount()} due` : ""}</button>
      <p class="small muted" style="margin-top:6px;text-align:center">Mixes your most-missed and overdue questions with ones you haven't seen yet.</p>
      ${QS().last ? `<p class="small muted" style="margin-top:12px;text-align:center">Last session: ${QS().last.score}% on ${QS().last.tag}</p>` : ""}
    </div>
    ${quiz3dSetupHtml()}
    </div>`;
  bindQuiz3dSetup();
  $$("[data-qtag]", view).forEach(c => c.onclick = () => renderQuiz(c.dataset.qtag));
  $("#quiz-start").onclick = () => startQuiz(sel);
  $("#quiz-weak").onclick = () => startQuiz("weak");
}
function startQuiz(tag) {
  const pool = tag === "weak" ? weakPool(10) : shuffle(D.QUESTIONS.filter(q => tag === "all" || q.tag === tag)).slice(0, 10);
  quiz = { active: true, tag, pool, i: 0, score: 0, answers: [] };
  renderQuizQuestion();
}
function renderQuizQuestion() {
  const q = quiz.pool[quiz.i];
  const keys = ["A", "B", "C", "D"];
  view.innerHTML = `<div class="quiz-wrap"><div class="quiz-card">
    <div class="quiz-meta"><span>Question ${quiz.i + 1} / ${quiz.pool.length}</span><span class="tag">${q.tag}${quiz.tag === "weak" ? (qStat(q) ? " · review" : " · new") : ""}</span><span>Score: ${quiz.score}</span></div>
    <div class="bar" style="margin-bottom:16px"><div style="width:${(quiz.i) / quiz.pool.length * 100}%"></div></div>
    <div class="quiz-stem">${esc(q.stem)}</div>
    <div id="quiz-opts">${q.opts.map((o, i) => `<button class="quiz-opt" data-opt="${i}"><span class="opt-key">${keys[i]}</span>${esc(o)}</button>`).join("")}</div>
    <div id="quiz-explain"></div>
    <div class="quiz-foot"><button class="btn ghost small" id="quiz-quit">Quit</button><button class="btn accent hidden" id="quiz-next">Next</button></div>
  </div></div>`;
  $("#quiz-quit").onclick = () => { quiz = null; renderQuiz(); };
  $$("#quiz-opts .quiz-opt").forEach(b => b.onclick = () => answerQuiz(+b.dataset.opt));
}
function answerQuiz(choice) {
  const q = quiz.pool[quiz.i];
  const correct = choice === q.a;
  if (correct) quiz.score++;
  recordAnswer(q, correct);
  quiz.answers.push({ q, choice, correct });
  $$("#quiz-opts .quiz-opt").forEach((b, i) => {
    b.disabled = true;
    if (i === q.a) b.classList.add("correct");
    else if (i === choice) b.classList.add("wrong");
  });
  $("#quiz-explain").innerHTML = `<div class="quiz-explain"><b>${correct ? "Correct." : "Not quite."}</b> ${esc(q.explain)}</div>`;
  const next = $("#quiz-next"); next.classList.remove("hidden");
  next.textContent = quiz.i + 1 >= quiz.pool.length ? "See results" : "Next";
  next.onclick = () => { quiz.i++; if (quiz.i >= quiz.pool.length) finishQuiz(); else renderQuizQuestion(); };
}
function finishQuiz() {
  const pct = Math.round(quiz.score / quiz.pool.length * 100);
  QS().sessions++; QS().best = Math.max(QS().best, pct);
  QS().last = { score: pct, tag: quiz.tag === "weak" ? "weak spots" : quiz.tag }; save(); refreshProgress();
  const review = quiz.answers.map(a => `<div class="review-item"><div class="q">${esc(a.q.stem)}</div><div class="${a.correct ? "a" : "w"}">${a.correct ? esc(a.q.opts[a.q.a]) : "You: " + esc(a.q.opts[a.choice]) + " · Correct: " + esc(a.q.opts[a.q.a])}</div></div>`).join("");
  view.innerHTML = `<div class="quiz-wrap"><div class="quiz-card">
    <div class="score-big">${pct}%</div>
    <p style="text-align:center;color:var(--muted)">${quiz.score} / ${quiz.pool.length} correct · ${pct >= 80 ? "Well done." : pct >= 60 ? "Good. Go over the ones you missed below." : "Keep going: go back over the modules and retry."}</p>
    <div class="quiz-foot" style="justify-content:center;gap:10px"><button class="btn accent" id="quiz-again">Retry new session</button><button class="btn" id="quiz-home">Back to topics</button></div>
    <h4 class="sec-h">Review</h4>${review}
  </div></div>`;
  $("#quiz-again").onclick = () => startQuiz(quiz.tag);
  $("#quiz-home").onclick = () => { quiz = null; renderQuiz(); };
  quiz.active = false;
}

/* ================= 3D QUIZ ================= */
const q3 = { mode: "find", layers: ["bone"], weak: true, spotSec: 60 };
let quiz3d = null;
const Q3_MODES = [{ id: "find", name: "Find it", icon: "" }, { id: "name", name: "Name it", icon: "" }, { id: "mixed", name: "Mixed", icon: "" }, { id: "spotter", name: "Spotter", icon: "" }];
const SPOT_SECS = [30, 45, 60, 90, 120];
const layerCount = id => (D.STRUCTURES_3D || []).filter(s => s.layer === id).length;
const nameable = layer => layerCount(layer) >= 4;          // "Name it" needs 3 believable wrong options from the same layer
const kbStr = kb => kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : kb + " KB";
function q3Candidates() {
  const ls = new Set(q3.layers);
  if (q3.mode === "spotter") return BANK3D.filter(q => ls.has(q.layer) && q.tag === "3d-name"); // typed answers: any layer works
  return BANK3D.filter(q => ls.has(q.layer) && (q3.mode === "mixed" ? (q.tag === "3d-find" || nameable(q.layer)) : q.tag === "3d-" + q3.mode && (q3.mode === "find" || nameable(q.layer))));
}
async function q3DownloadKB() {
  const ls = new Set(["bone"].concat(q3.layers));
  try { return await D.modelKB(D.STRUCTURES_3D.filter(s => ls.has(s.layer))); } catch (e) { return { total: 0, todo: 0 }; }
}
function quiz3dSetupHtml() {
  if (!D.STRUCTURES_3D) return "";
  const q = QS3();
  return `<div class="quiz-card mt q3d-setup" id="q3d-setup">
    <h3 class="q3d-h">3D quiz</h3>
    <p class="small muted">Find structures on the real 3D model, or name the highlighted one.</p>
    <div class="chip-row">${Q3_MODES.map(m => `<button class="chip ${m.id === q3.mode ? "active" : ""}" data-q3mode="${m.id}">${m.name}</button>`).join("")}</div>
    <div class="q3-spot${q3.mode === "spotter" ? "" : " hidden"}" id="q3-spot">
      <p class="small muted">Like a practical exam: each structure is tagged on the model and you have a set time to type or pick its name. You only see your results at the end.</p>
      <label class="small">Time per structure <select id="q3-spotsec">${SPOT_SECS.map(n => `<option value="${n}"${n === q3.spotSec ? " selected" : ""}>${n} seconds</option>`).join("")}</select></label>
    </div>
    <div class="q3d-layers">${D.LAYERS_3D.map(L => {
      const n = layerCount(L.id), off = !n;
      return `<label class="v3d-layer${off ? " off" : ""}"><input type="checkbox" data-q3layer="${L.id}" ${q3.layers.includes(L.id) ? "checked" : ""} ${off ? "disabled" : ""}><i style="background:${L.color}"></i><span>${esc(L.name)}</span><small>${off ? "not in dataset" : n + (nameable(L.id) ? "" : " · find it only") + (() => { const ls = (D.STRUCTURES_3D || []).filter(s => s.layer === L.id), k = ls.filter(s => s.schematic).length; return !k ? "" : k === ls.length ? " · schematic course" : " · partly schematic"; })()}</small></label>`;
    }).join("")}</div>
    <label class="toggle-row q3d-weak"><input type="checkbox" id="q3-weak" ${q3.weak ? "checked" : ""}> <span>Prioritise weak spots <small class="muted">(missed + overdue first, then new)</small></span></label>
    <p class="small muted" id="q3-info"></p>
    <button class="btn accent" id="q3d-start" style="width:100%;justify-content:center;padding:13px">Start 3D session</button>
    ${q.sessions ? `<p class="small muted" style="margin-top:10px;text-align:center">3D best ${q.best}% · ${q.sessions} session${q.sessions > 1 ? "s" : ""}${q.last ? ` · last ${q.last.score}%` : ""}</p>` : ""}
  </div>`;
}
function bindQuiz3dSetup() {
  const box = $("#q3d-setup"); if (!box) return;
  const refresh = async () => {
    const c = q3Candidates(), due = dueCount(c), btn = $("#q3d-start");
    if (!btn) return;
    btn.disabled = !c.length;
    const kb = await q3DownloadKB(); const info = $("#q3-info"); if (!info) return;
    info.textContent = !c.length ? (q3.layers.length ? "No questions for this mode with these layers. Layers with fewer than 4 structures only work with “Find it”." : "Pick at least one layer.")
      : `${c.length} questions available${due ? ` · ${due} due` : ""} · models ${kbStr(kb.total)}${kb.todo ? `, ${kbStr(kb.todo)} still to download` : ", all saved on this device"}`;
  };
  $$("[data-q3mode]", box).forEach(b => b.onclick = () => { q3.mode = b.dataset.q3mode; $$("[data-q3mode]", box).forEach(x => x.classList.toggle("active", x === b)); $("#q3-spot").classList.toggle("hidden", q3.mode !== "spotter"); refresh(); });
  $("#q3-spotsec").onchange = e => { q3.spotSec = +e.target.value; };
  $$("[data-q3layer]", box).forEach(c => c.onchange = () => { q3.layers = $$("[data-q3layer]:checked", box).map(x => x.dataset.q3layer); refresh(); });
  $("#q3-weak").onchange = e => { q3.weak = e.target.checked; };
  $("#q3d-start").onclick = startQuiz3d;
  refresh();
}
async function startQuiz3d() {
  const cands = q3Candidates(); if (!cands.length) return;
  const kb = await q3DownloadKB();
  if (kb.todo > 10 * 1024 && !confirm(`This quiz downloads about ${kbStr(kb.todo)} of 3D models. They download once and are then saved on this device. Continue?`)) return;
  const qs = q3.weak ? weakPool(10, cands) : shuffle(cands).slice(0, 10);
  quiz3d = { qs, i: 0, score: 0, answers: [], layers: q3.layers.slice(), answered: false, peel: false, ctl: null, spot: q3.mode === "spotter", secs: q3.spotSec, timer: 0 };
  setCrumb("Quiz Mode", "3D");
  view.innerHTML = `<div class="quiz-wrap"><div class="quiz-card q3d-card">
    <div class="quiz-meta"><span id="q3-count">Loading models…</span><span class="tag" id="q3-tag">3D</span><span id="q3-score">Score: 0</span></div>
    <div class="bar" style="margin-bottom:12px"><div id="q3-bar" style="width:0%"></div></div>
    <div class="quiz-stem" id="q3-stem">Getting the 3D model ready…</div>
    <div id="q3d-root"></div>
    <div class="q3d-tools hidden" id="q3-tools"><button class="btn ghost small" id="q3-peel" title="While on, taps hide a structure so you can reach deeper ones">Peel: off</button><button class="btn ghost small" id="q3-unhide">Unhide all</button></div>
    <div id="q3-opts"></div><div id="quiz-explain"></div>
    <div class="quiz-foot"><button class="btn ghost small" id="q3-quit">Quit</button><button class="btn accent hidden" id="q3-next">Next</button></div>
  </div></div>`;
  $("#q3-quit").onclick = () => { if (quiz3d) clearInterval(quiz3d.timer); if (unmount3d) { unmount3d(); unmount3d = null; } quiz3d = null; renderQuiz(); };
  $("#q3-peel").onclick = () => { quiz3d.peel = !quiz3d.peel; $("#q3-peel").textContent = "Peel: " + (quiz3d.peel ? "on" : "off"); $("#q3-peel").classList.toggle("active", quiz3d.peel); };
  $("#q3-unhide").onclick = () => quiz3d.ctl && quiz3d.ctl.unhideAll();
  const session = quiz3d;
  let m;
  try { m = await import(new URL("js/viewer3d.js", document.baseURI).href); }
  catch (e) { if (quiz3d === session) $("#q3-stem").innerHTML = `<div class="warn-box"><b>The 3D quiz couldn't load.</b> Check your connection and try again.</div>`; return; }
  if (quiz3d !== session) return;
  if (unmount3d) unmount3d();
  unmount3d = m.mount($("#q3d-root"), { D, esc, goTopic, moduleName: id => id }, null, { quiz: true, layers: session.layers, onPick: id => q3Pick(id) });
  session.ctl = unmount3d.ctl;
  if (!session.ctl) { $("#q3-stem").textContent = "The 3D quiz needs WebGL, which this device doesn't support. The text quiz still works."; return; }
  const loaded = new Set(await session.ctl.ready);
  if (quiz3d !== session) return;
  session.qs = session.qs.filter(q => loaded.has(q.sid));   // drop anything that failed to download
  if (!session.qs.length) { $("#q3-stem").textContent = "The models didn't download. Check your connection and try again."; return; }
  q3Show();
}
const s3 = id => D.STRUCTURES_3D.find(s => s.id === id);
function q3Show() {
  if (quiz3d.spot) return spotShow();
  const z = quiz3d, q = z.qs[z.i], s = s3(q.sid);
  z.answered = false; z.peel = false;
  z.ctl.clearMarks(); z.ctl.unhideAll(); z.ctl.ghostExcept(null);
  $("#q3-count").textContent = `Question ${z.i + 1} / ${z.qs.length}`;
  $("#q3-tag").textContent = (q.tag === "3d-find" ? "find it" : "name it") + (q3.weak ? (qStat(q) ? " · review" : " · new") : "");
  $("#q3-score").textContent = "Score: " + z.score;
  $("#q3-bar").style.width = (z.i / z.qs.length * 100) + "%";
  $("#quiz-explain").innerHTML = ""; $("#q3-next").classList.add("hidden");
  $("#q3-peel").textContent = "Peel: off"; $("#q3-peel").classList.remove("active");
  if (q.tag === "3d-find") {
    $("#q3-stem").innerHTML = `Tap the <b>${esc(s.name)}</b> on the model.`;
    $("#q3-tools").classList.remove("hidden");
    $("#q3-opts").innerHTML = `<p class="small muted">Rotate and zoom as needed. Deep muscle? Turn on Peel and tap the ones in the way to hide them.</p>`;
    z.ctl.frame(null);
  } else {
    $("#q3-stem").textContent = "Name the highlighted structure.";
    $("#q3-tools").classList.add("hidden");
    const wrong = shuffle(D.STRUCTURES_3D.filter(x => x.layer === s.layer && x.id !== s.id)).slice(0, 3);
    const opts = shuffle([s].concat(wrong));
    const keys = ["A", "B", "C", "D"];
    $("#q3-opts").innerHTML = opts.map((o, i) => `<button class="quiz-opt" data-q3opt="${o.id}"><span class="opt-key">${keys[i]}</span>${esc(o.name)}</button>`).join("");
    $$("[data-q3opt]").forEach(b => b.onclick = () => q3Answer(b.dataset.q3opt));
    z.ctl.ghostExcept(s.id);       // other muscles/vessels go see-through so the target is never hidden
    z.ctl.frame([s.id], 1.8);      // zoom to it, with some surroundings for context
    z.ctl.mark(s.id, 0xc0412b);
  }
}
function q3Pick(id) {
  const z = quiz3d; if (!z || z.answered) return;
  const q = z.qs[z.i]; if (q.tag !== "3d-find") return;
  if (z.peel) { if (id) z.ctl.hide(id); return; }
  if (!id) return; // tapped empty space
  q3Answer(id);
}
function q3Answer(choice) {
  const z = quiz3d, q = z.qs[z.i], s = s3(q.sid);
  if (z.answered) return; z.answered = true;
  const correct = choice === q.sid;
  if (correct) z.score++;
  recordAnswer(q, correct);
  z.answers.push({ q, choice, correct });
  if (q.tag === "3d-find") {
    z.ctl.unhideAll();
    if (correct) z.ctl.flash(choice, 0x4ade80, 1400);
    else { z.ctl.flash(choice, 0xf87171, 900); setTimeout(() => { if (quiz3d === z && z.answers.length === z.i + 1) z.ctl.pulse(q.sid); }, 950); }
  } else {
    $$("[data-q3opt]").forEach(b => { b.disabled = true; if (b.dataset.q3opt === q.sid) b.classList.add("correct"); else if (b.dataset.q3opt === choice) b.classList.add("wrong"); });
    z.ctl.pulse(q.sid);
  }
  $("#q3-tools").classList.add("hidden");
  const picked = choice ? s3(choice) : null;
  $("#quiz-explain").innerHTML = `<div class="quiz-explain"><b>${correct ? "Correct." : "Not quite."}</b> ${correct ? `That's the ${esc(s.name)}.` : `${picked ? `That was the ${esc(picked.name)}. ` : ""}The ${q.tag === "3d-find" ? "pulsing" : "highlighted"} structure is the <b>${esc(s.name)}</b>.`}
    <a href="#" id="q3-study">Study this topic</a></div>`;
  $("#q3-study").onclick = e => { e.preventDefault(); if (unmount3d) { unmount3d(); unmount3d = null; } quiz3d = null; goTopic(s.link.module, s.link.topic); };
  const next = $("#q3-next"); next.classList.remove("hidden");
  next.textContent = z.i + 1 >= z.qs.length ? "See results" : "Next";
  next.onclick = () => { z.i++; if (z.i >= z.qs.length) q3Finish(); else q3Show(); };
}
/* ---- Spotter: timed stations, typed answers, results only at the end ---- */
const spotNorm = t => String(t).toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ")
  .replace(/\b(the|of|right|muscle|m|nerve|n|artery|a|vein|veins|v|bone)\b/g, " ").replace(/\s+/g, " ").trim();
function spotCorrect(text, s) {
  const t = spotNorm(text); if (!t) return false;
  if ([s.name].concat(s.match.filter(m => !m.startsWith("re:"))).some(n => spotNorm(n) === t)) return true;
  const raw = String(text).trim(); // pattern entries (e.g. "biceps" not followed by "femoris") must match the whole answer
  return s.match.some(m => { if (!m.startsWith("re:")) return false; try { return new RegExp("^(?:" + m.slice(3) + ")$", "i").test(raw); } catch (e) { return false; } });
}
const fmtSec = n => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
function spotShow() {
  const z = quiz3d, q = z.qs[z.i], s = s3(q.sid);
  clearInterval(z.timer);
  z.ctl.clearMarks(); z.ctl.unhideAll();
  $("#q3-count").textContent = `Structure ${z.i + 1} / ${z.qs.length}`;
  $("#q3-tag").textContent = "spotter";
  $("#q3-bar").style.width = (z.i / z.qs.length * 100) + "%";
  $("#q3-tools").classList.add("hidden"); $("#q3-next").classList.add("hidden"); $("#quiz-explain").innerHTML = "";
  $("#q3-stem").textContent = "Name the tagged structure.";
  const names = [...new Set(D.STRUCTURES_3D.filter(x => z.layers.includes(x.layer)).map(x => x.name))].sort();
  $("#q3-opts").innerHTML = `<form class="spot-form" id="spot-form" autocomplete="off">
      <input id="spot-in" list="spot-list" placeholder="Type or pick the name" aria-label="Structure name" autocapitalize="off" spellcheck="false">
      <datalist id="spot-list">${names.map(n => `<option value="${esc(n)}">`).join("")}</datalist>
      <button class="btn accent" type="submit">${z.i + 1 >= z.qs.length ? "Finish" : "Next"}</button>
    </form>`;
  z.ctl.ghostExcept(s.id); z.ctl.frame([s.id], 4); z.ctl.mark(s.id, 0xc0412b); // wide view: like a real spotter, the context counts
  const t0 = Date.now(), left = () => Math.max(0, z.secs - Math.floor((Date.now() - t0) / 1000));
  const show = () => { const el = $("#q3-score"); if (el) { el.textContent = fmtSec(left()); el.classList.toggle("spot-low", left() <= 10); } };
  show();
  z.timer = setInterval(() => {
    if (quiz3d !== z || !$("#spot-in")) return clearInterval(z.timer);
    show(); if (!left()) spotSubmit(z.secs);
  }, 250);
  $("#spot-form").onsubmit = e => { e.preventDefault(); spotSubmit(Math.min(z.secs, Math.round((Date.now() - t0) / 1000))); };
}
function spotSubmit(used) {
  const z = quiz3d, q = z.qs[z.i], s = s3(q.sid);
  clearInterval(z.timer);
  const text = ($("#spot-in") || {}).value || "", correct = spotCorrect(text, s);
  if (correct) z.score++;
  recordAnswer(q, correct);
  z.answers.push({ q, typed: text.trim(), correct, used });
  z.i++;
  if (z.i >= z.qs.length) q3Finish(); else spotShow();
}
function q3Finish() {
  const z = quiz3d, pct = Math.round(z.score / z.qs.length * 100);
  if (unmount3d) { unmount3d(); unmount3d = null; }
  QS3().sessions++; QS3().best = Math.max(QS3().best, pct);
  QS3().last = { score: pct, mode: z.spot ? "spotter" : q3.mode, layers: z.layers }; save();
  const review = z.answers.map(a => { const s = s3(a.q.sid), c = a.choice ? s3(a.choice) : null;
    if (z.spot) return `<div class="review-item"><div class="q">${esc(s.name)} <span class="muted small">· ${a.used >= z.secs ? "time ran out" : a.used + " s"}</span></div><div class="${a.correct ? "a" : "w"}">${a.correct ? "Correct" + (spotNorm(a.typed) !== spotNorm(s.name) ? " (you wrote: " + esc(a.typed) + ")" : "") : "You: " + esc(a.typed || "no answer")}</div></div>`;
    return `<div class="review-item"><div class="q">${a.q.tag === "3d-find" ? "Find" : "Name"}: ${esc(s.name)}</div><div class="${a.correct ? "a" : "w"}">${a.correct ? "Correct" : "You: " + esc(c ? c.name : "—") + " · Correct: " + esc(s.name)}</div></div>`; }).join("");
  view.innerHTML = `<div class="quiz-wrap"><div class="quiz-card">
    <div class="score-big">${pct}%</div>
    <p style="text-align:center;color:var(--muted)">${z.score} / ${z.qs.length} correct ${z.spot ? "in Spotter" : "in 3D"} · ${pct >= 80 ? "Well done." : pct >= 60 ? "Good. Go over the misses below." : "Keep going: look around the 3D atlas and try again."}</p>
    <div class="quiz-foot" style="justify-content:center;gap:10px"><button class="btn accent" id="q3-again">Retry new session</button><button class="btn" id="q3-home">Back to quiz</button></div>
    <h4 class="sec-h">Review</h4>${review}
  </div></div>`;
  quiz3d = null;
  $("#q3-again").onclick = startQuiz3d;
  $("#q3-home").onclick = () => renderQuiz();
}

/* ================= SEARCH ================= */
function buildIndex() {
  const idx = [];
  D.SPACES.forEach(s => idx.push({ mod: "spaces", topic: s.id, title: s.name, sub: s.sub, hay: (s.name + " " + s.sub + " " + s.contents.map(c => c.name).join(" ")).toLowerCase() }));
  D.ANASTOMOSES.forEach(a => idx.push({ mod: "flow", topic: a.id, title: a.name, sub: a.region, hay: (a.name + " " + a.contributors.map(c => c.v).join(" ")).toLowerCase() }));
  D.NERVES.forEach(n => idx.push({ mod: "nerves", topic: n.id, title: n.name + " nerve", sub: n.roots, hay: (n.name + " " + n.roots + " " + n.motor.join(" ")).toLowerCase() }));
  D.LESIONS.forEach(l => idx.push({ mod: "lesions", topic: l.id, title: l.name, sub: l.siteLabel, hay: (l.name + " " + l.siteLabel + " " + l.nerves.join(" ")).toLowerCase() }));
  D.CLINICAL.forEach(c => idx.push({ mod: "clinical", topic: c.id, title: c.title, sub: c.cat + " · " + c.region, hay: (c.title + " " + c.anatomy + " " + c.region).toLowerCase() }));
  D.CROSSSECTIONS.forEach(c => idx.push({ mod: "dissect", topic: c.id, title: c.name + " (cross-section)", sub: c.limb, hay: (c.name + " " + c.compartments.map(x => x.name).join(" ")).toLowerCase() }));
  D.EMBRYO.anomalies.forEach(a => idx.push({ mod: "embryo", topic: "anomalies", title: a.name, sub: a.tag, hay: (a.name + " " + a.mech).toLowerCase() }));
  (D.STRUCTURES_3D || []).forEach(s => idx.push({ mod: "3d", topic: s.id, title: s.name + " (3D)", sub: "3D atlas · " + s.layer, hay: (s.name + " " + s.match.join(" ") + " 3d " + s.layer).toLowerCase() }));
  D.PULSE_POINTS.forEach(p => idx.push({ mod: "vascular", topic: "compression", title: p.name + " pulse/compression", sub: p.where, hay: (p.name + " " + p.where).toLowerCase() }));
  return idx;
}
let SEARCH_IDX = [];
function openSearch() {
  $("#search-overlay").classList.remove("hidden");
  const inp = $("#search-input"); inp.value = ""; inp.focus(); doSearch("");
}
function closeSearch() { $("#search-overlay").classList.add("hidden"); }
function doSearch(q) {
  q = q.trim().toLowerCase();
  const res = q ? SEARCH_IDX.filter(i => i.hay.includes(q)).slice(0, 30) : SEARCH_IDX.slice(0, 12);
  $("#search-results").innerHTML = res.length ? res.map((r, i) => `<div class="sr-item" data-sri="${i}"><span class="sr-mod">${r.mod}</span><span><span class="sr-title">${esc(r.title)}</span><br><span class="sr-sub">${esc(r.sub)}</span></span></div>`).join("") : '<div class="sr-empty">No matches. Try “median”, “wrist drop”, “scaphoid”…</div>';
  $$("#search-results .sr-item").forEach(el => el.onclick = () => {
    const r = res[+el.dataset.sri]; closeSearch();
    goTopic(r.mod, r.topic);
  });
}
/* open a module with a given topic selected (used by search and the 3D atlas) */
function goTopic(mod, topic) {
  if (mod === "spaces") spaceSel = topic; if (mod === "flow") flowSel = topic;
  if (mod === "nerves") nerveSel = topic; if (mod === "lesions") lesionSel = topic;
  if (mod === "clinical") { clinSel = topic; clinMode = "scenarios"; }
  if (mod === "dissect") { dissectMode = "sections"; xsLevel = topic; }
  if (mod === "vascular") vascMode = topic === "compression" ? "compression" : "cranial";
  location.hash = "#/" + mod + (mod === "3d" && topic ? "/" + topic : "");
}

/* ---------------- mobile: long chip rows → <select> (CSS shows it under 640px) ---------------- */
function chipSelects(root) {
  $$(".chip-row, .stage-controls", root).forEach(row => {
    if (row.dataset.sel) return;
    const chipsEls = $$(":scope > .chip", row);
    if (chipsEls.length < 7) return;
    row.dataset.sel = "1"; row.classList.add("has-select");
    const sel = document.createElement("select");
    sel.className = "chip-select"; sel.setAttribute("aria-label", "Choose topic");
    sel.innerHTML = chipsEls.map((c, i) => `<option value="${i}"${c.classList.contains("active") ? " selected" : ""}>${esc(c.textContent.trim())}</option>`).join("");
    sel.onchange = () => { chipsEls[+sel.value].click(); };
    row.parentNode.insertBefore(sel, row);
  });
}
new MutationObserver(() => chipSelects(view)).observe(view, { childList: true, subtree: true });

/* ================= 3D ATLAS (lazy) ================= */
/* Which 3D structures a module topic is about. Uses the topic's existing text (D.namedIn3D)
   plus every structure whose data-3d.js link points at this topic. */
function focusFor(mod, topic) {
  if (!D.STRUCTURES_3D) return null;
  const named = t => D.namedIn3D(t);
  const linked = D.STRUCTURES_3D.filter(s => s.link.module === mod && s.link.topic === topic).map(s => s.id);
  const muscles = ids => ids.filter(id => D.STRUCTURES_3D.find(s => s.id === id).layer === "muscle");
  const uniq = a => [...new Set(a)];
  if (mod === "nerves") {
    const n = D.NERVES.find(x => x.id === topic); if (!n) return null;
    const tube = linked.filter(id => D.STRUCTURES_3D.find(s => s.id === id).schematic); // the nerve itself (schematic course)
    return { ids: uniq(tube.concat(muscles(named(n.motor.join(" ; ")).concat(linked)))), title: n.name + " nerve", sub: "Muscles it supplies · " + n.roots + (tube.length ? " · nerve drawn as a schematic course" : ""), study: { module: mod, topic } };
  }
  if (mod === "spaces") {
    const sp = D.SPACES.find(x => x.id === topic); if (!sp) return null;
    return { ids: uniq(named(JSON.stringify([sp.boundaries, sp.roof, sp.floor, sp.contents])).concat(linked)), title: sp.name, sub: "Walls, floor and contents shown in 3D", study: { module: mod, topic } };
  }
  if (mod === "flow") {
    const a = D.ANASTOMOSES.find(x => x.id === topic); if (!a) return null;
    return { ids: uniq(named(JSON.stringify([a.name, a.contributors])).concat(linked)), title: a.name, sub: a.region, study: { module: mod, topic } };
  }
  if (mod === "lesions") {
    const L = D.LESIONS.find(x => x.id === topic); if (!L) return null;
    const para = uniq(muscles(named(L.motor.map(m => m[0]).join(" ; "))));
    const hurt = D.STRUCTURES_3D.filter(s => (s.lesions || []).includes(topic)).map(s => s.id); // nerve tubes to light up
    return { ids: para.concat(hurt), title: L.name, study: { module: mod, topic }, lesion: { name: L.name, site: L.siteLabel, nerves: L.nerves, paralysed: para, injured: hurt } };
  }
  return null;
}
/* #/3d/<structure-id> · #/3d/<module>.<topic> · #/3d/nerve_<nerve-id> */
function focusFromArg(arg) {
  if (!arg || !D.STRUCTURES_3D) return null;
  arg = decodeURIComponent(arg);
  const m = /^nerve_(.+)$/.exec(arg); if (m) arg = "nerves." + m[1];
  if (arg.includes(".")) { const [mod, topic] = arg.split("."); return focusFor(mod, topic); }
  const s = D.STRUCTURES_3D.find(x => x.id === arg); if (!s) return null;
  return { ids: [s.id], title: s.name, sub: D.LAYERS_3D.find(l => l.id === s.layer).name.replace(/ies$/, "y").replace(/s$/, "") + " · right side", study: s.link };
}
let unmount3d = null, load3dSeq = 0;
const loadScript = src => new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
/* ================= ABOUT ================= */
/* ================= GET THE APP (website only) ================= */
const APK_URL = "https://github.com/celestial-zenny/anatomylab-3d-viewer/releases/latest/download/AnatomyLab.apk"; // starts the download directly
const SITE_URL = "https://thistomy.vercel.app/";
const platform = () => /android/i.test(navigator.userAgent) ? "android" : /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "ios" : "other";
function renderGetApp() {
  setCrumb("Get the app");
  const pf = platform();
  const android = `<h2 class="toc-h">Android phones</h2>
    <a class="btn accent get-apk" href="${APK_URL}" download>Download the app for Android</a>
    <p class="small muted">About 5 MB. Free, no account, no adverts.</p>
    <ol class="get-steps">
      <li>Tap the button above. Your phone may warn that the file "might be harmful": tap <b>Download anyway</b>. Phones show this for any app that isn't from the Play Store.</li>
      <li>When it finishes, tap <b>Open</b> in the notification (or find <b>AnatomyLab.apk</b> in your Downloads).</li>
      <li>If your phone says it can't install apps from this source, tap <b>Settings</b>, switch on <b>Allow from this source</b>, then go back.</li>
      <li>Tap <b>Install</b>, then <b>Open</b>. AnatomyLab now has its own icon and works with no internet.</li>
    </ol>
    <p class="small muted">To update later, come back here and download again. Your progress is kept.</p>`;
  const ios = `<h2 class="toc-h">iPhone and iPad</h2>
    <p>There's no App Store version, but you can add the website to your home screen and it works like an app, even offline.</p>
    <ol class="get-steps">
      <li>Open <b>${esc(SITE_URL.replace(/^https:\/\/|\/$/g, ""))}</b> in <b>Safari</b>.</li>
      <li>Tap the <b>Share</b> button (the square with an arrow pointing up).</li>
      <li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>
      <li>Open AnatomyLab from the new icon. Visit each module once while online so it's saved for offline use.</li>
    </ol>`;
  const other = `<p>On a computer you can keep using this website. To put AnatomyLab on your phone, open <b>${esc(SITE_URL.replace(/^https:\/\/|\/$/g, ""))}</b> on the phone and come back to this page.</p>`;
  view.innerHTML = `<div class="toc about get-app">
    <h1>Get the app</h1>
    <p class="toc-intro">Put AnatomyLab on your phone so it opens from an icon and works without internet.</p>
    ${pf === "ios" ? ios + android : pf === "android" ? android + ios : other + android + ios}
  </div>`;
}
function renderAbout() {
  setCrumb("About");
  const app = !!window.AL_APP;
  view.innerHTML = `<div class="toc about">
    <h1>About AnatomyLab</h1>
    <p class="toc-intro">A free study aid for limb anatomy: spaces, blood supply, nerves, lesions, clinical notes, a 3D atlas and quizzes.</p>
    <h2 class="toc-h">Version</h2>
    <p>${esc(window.AL_VERSION || "dev")}${app ? " (Android app)" : " (website)"}</p>
    <h2 class="toc-h">Educational use only</h2>
    <p>This app is for learning, not for clinical decisions. The diagrams are schematic and the notes may contain mistakes. Check everything against your atlas and your lecturers.</p>
    <h2 class="toc-h">Privacy</h2>
    <p>No data leaves your device. Your progress and quiz results are saved only on this device, and there are no accounts, analytics or trackers. ${app ? "The app works fully offline: every page, font and 3D model is bundled inside it." : "Pages and 3D models are downloaded from this website once and then kept on your device so they work offline."} You can export or delete your progress from the menu at any time.</p>
    <h2 class="toc-h">3D models</h2>
    <p>3D models: <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, licensed under <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener">CC BY 4.0</a>. The models were simplified and compressed for this app.</p>
    <p class="small muted">Three.js (MIT licence) draws the 3D view. Headings use Source Serif 4 (SIL Open Font License).</p>
  </div>`;
}

function render3d(arg) {
  const R = REGIONS[region];
  setCrumb("3D Atlas", R.short);
  view.innerHTML = pageHead("", R.name + ": 3D atlas", `A model of the right ${R.short} you can rotate. Bones load first. Switch on more layers below; each one downloads once and then stays on this device. Only ${R.short} structures are loaded.`) + `<div id="v3d-root"><div class="stage"><p class="muted">Loading…</p></div></div>`;
  const seq = ++load3dSeq;
  (D.STRUCTURES_3D ? Promise.resolve() : loadScript("js/data-3d.js"))
    .then(() => import(new URL("js/viewer3d.js", document.baseURI).href))
    .then(m => {
      if (seq !== load3dSeq || !$("#v3d-root")) return;
      let focus = focusFromArg(arg);
      if (arg && !focus) { // a link to the other region's structure or topic: switch region
        const was = region; applyRegion(region === "ll" ? "ul" : "ll");
        focus = focusFromArg(arg);
        if (focus) { save(); refreshProgress(); toast("Switched to " + REGIONS[region].short); render3d(arg); return; }
        applyRegion(was);
        toast("Nothing in 3D for that link, so here is the whole model");
      }
      unmount3d = m.mount($("#v3d-root"), { D, esc, goTopic, moduleName: id => (MODULES.find(x => x.id === id) || { name: id }).name }, focus);
    })
    .catch(() => {
      if (seq !== load3dSeq || !$("#v3d-root")) return;
      $("#v3d-root").innerHTML = `<div class="warn-box"><b>The 3D atlas couldn't load.</b> Check your connection and <a href="#/3d" onclick="location.reload()">try again</a>.</div>`;
    });
}

/* ================= ROUTER ================= */
function route() {
  const h = (location.hash || "#/home").replace(/^#\//, "");
  const [mod, arg] = h.split("/");
  load3dSeq++; quiz3d = null;
  if (unmount3d) { unmount3d(); unmount3d = null; }
  $("#sidebar").classList.remove("open");
  $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.nav === mod));
  window.scrollTo(0, 0);
  switch (mod) {
    case "spaces": renderSpaces(); break;
    case "flow": renderFlow(); break;
    case "dissect": renderDissect(); break;
    case "nerves": renderNerves(); break;
    case "clinical": renderClinical(); break;
    case "embryo": renderEmbryo(); break;
    case "lesions": renderLesions(); break;
    case "vascular": renderVascular(); break;
    case "quiz": renderQuiz(arg); break;
    case "3d": render3d(arg); break;
    case "about": renderAbout(); break;
    case "app": if (window.AL_APP) renderHome(); else renderGetApp(); break;
    default: renderHome();
  }
}
let figQueued = false; // caption diagrams after any render, including partial re-renders
new MutationObserver(() => { if (figQueued) return; figQueued = true; requestAnimationFrame(() => { figQueued = false; figures(); }); })
  .observe(view, { childList: true, subtree: true });
function buildNav() {
  $("#nav").innerHTML = MODULES.map(m => `<div class="nav-item${m.num ? "" : " nav-extra"}" data-nav="${m.id}"><span class="n-num">${m.num ? +m.num : ""}</span>${m.name}</div>`).join("");
  $$(".nav-item").forEach(n => n.onclick = () => location.hash = "#/" + n.dataset.nav);
}

function setRegion(r) {
  if (r === region) return;
  quiz = null; quiz3d = null;
  applyRegion(r); save(); refreshProgress();
  toast("Studying the " + REGIONS[region].short);
  const parts = (location.hash || "#/home").split("/");
  if (parts.length > 2) location.hash = parts[0] + "/" + parts[1]; else route();
}

/* ---------------- init ---------------- */
buildNav();
$$("#region-switch [data-region]").forEach(b => b.onclick = () => setRegion(b.dataset.region));
applyRegion(store.region);
$("#menu-toggle").onclick = () => $("#sidebar").classList.toggle("open");
$("#search-btn").onclick = openSearch;
$("#search-input").addEventListener("input", e => doSearch(e.target.value));
$("#search-overlay").addEventListener("click", e => { if (e.target.id === "search-overlay") closeSearch(); });
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  if (e.key === "Escape") closeSearch();
});
$("#reset-progress").onclick = () => { if (confirm("Clear all saved progress and quiz scores?")) { store = freshStore(); store.region = region; save(); refreshProgress(); route(); toast("Progress reset"); } };
$("#export-progress").onclick = exportProgress;
$("#import-progress").onclick = () => $("#import-file").click();
$("#import-file").onchange = e => { const f = e.target.files[0]; if (f) importProgress(f); e.target.value = ""; };
window.addEventListener("hashchange", route);
refreshProgress();
route();
})();
