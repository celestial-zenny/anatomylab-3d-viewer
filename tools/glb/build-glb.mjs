/* Build compressed 3D models for the atlas.
   Reads js/data-3d.js, downloads each structure's BodyParts3D STL files, simplifies them and
   writes one meshopt-compressed .glb per region and layer to models/<region>-<layer>.glb
   (e.g. models/ul-muscle.glb). Inside each file every structure is one node whose name is its
   structure id. Also writes models/manifest.json with sizes and a content hash per file.
   Usage: node build-glb.mjs [--only ul-bone,ll-muscle] [--cache <dir>] */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { Document, NodeIO } from "@gltf-transform/core";
import { EXTMeshoptCompression, KHRMeshQuantization } from "@gltf-transform/extensions";
import { weld, simplify, quantize, meshopt, dedup, prune } from "@gltf-transform/functions";
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const outDir = path.join(root, "models");
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const only = arg("--only") ? new Set(arg("--only").split(",")) : null;
const cacheDir = arg("--cache") || path.join(here, ".stl-cache");

/* How much to keep, per layer. ratio = target share of triangles; error = largest allowed
   surface deviation as a share of the mesh size (meshoptimizer), so shapes stay recognisable. */
const SIMPLIFY = {
  bone: { ratio: 0.5, error: 0.002 },
  muscle: { ratio: 0.3, error: 0.003 },
  default: { ratio: 0.5, error: 0.002 }
};

/* ---- load the structure list the app uses ---- */
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data-3d.js"), "utf8"), ctx);
const D = ctx.window.DATA;

/* ---- STL ---- */
async function getSTL(file) {
  fs.mkdirSync(cacheDir, { recursive: true });
  const local = path.join(cacheDir, file + ".stl");
  if (fs.existsSync(local)) return fs.readFileSync(local);
  for (let tryNo = 1; ; tryNo++) {
    try {
      const res = await fetch(D.stlUrl(file));
      if (!res.ok) throw new Error("HTTP " + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(local, buf);
      return buf;
    } catch (e) {
      if (tryNo >= 4) throw new Error(`${file}: ${e.message}`);
      await new Promise(r => setTimeout(r, 1000 * 2 ** tryNo));
    }
  }
}
function parseSTL(buf) {
  const n = buf.length >= 84 ? buf.readUInt32LE(80) : 0;
  if (n && buf.length === 84 + n * 50) { // binary
    const pos = new Float32Array(n * 9);
    for (let i = 0; i < n; i++) {
      const o = 84 + i * 50 + 12;
      for (let k = 0; k < 9; k++) pos[i * 9 + k] = buf.readFloatLE(o + k * 4);
    }
    return pos;
  }
  const nums = [...buf.toString("latin1").matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(m => [+m[1], +m[2], +m[3]]);
  return new Float32Array(nums);
}

/* ---- build one region/layer file ---- */
async function buildGroup(key, list) {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const scene = doc.createScene(key);
  let rawBytes = 0;
  for (const s of list) {
    const mesh = doc.createMesh(s.id);
    for (const f of s.files) {
      const buf = await getSTL(f); rawBytes += buf.length;
      const pos = parseSTL(buf);
      const acc = doc.createAccessor().setType("VEC3").setArray(pos).setBuffer(buffer);
      mesh.addPrimitive(doc.createPrimitive().setAttribute("POSITION", acc));
    }
    scene.addChild(doc.createNode(s.id).setMesh(mesh));
  }
  const trisOf = () => doc.getRoot().listMeshes().reduce((a, m) => a + m.listPrimitives().reduce((b, p) => b + (p.getIndices() ? p.getIndices().getCount() : p.getAttribute("POSITION").getCount()) / 3, 0), 0);
  const layer = list[0].layer;
  const opt = SIMPLIFY[layer] || SIMPLIFY.default;
  await doc.transform(weld());
  const before = trisOf();
  await MeshoptSimplifier.ready;
  await doc.transform(
    simplify({ simplifier: MeshoptSimplifier, ratio: opt.ratio, error: opt.error }),
    dedup(), prune(),
    quantize({ quantizePosition: 14 }),
    meshopt({ encoder: MeshoptEncoder, level: "high" })
  );
  const after = trisOf();
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
  doc.createExtension(KHRMeshQuantization).setRequired(true);
  await MeshoptEncoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
  const glb = Buffer.from(await io.writeBinary(doc));
  fs.writeFileSync(path.join(outDir, key + ".glb"), glb);
  return {
    kb: Math.round(glb.length / 1024), rawKB: Math.round(rawBytes / 1024),
    trisBefore: before, trisAfter: after,
    hash: crypto.createHash("sha256").update(glb).digest("hex").slice(0, 10),
    ids: list.map(s => s.id)
  };
}

fs.mkdirSync(outDir, { recursive: true });
const manifestPath = path.join(outDir, "manifest.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : { files: {} };
const groups = {};
for (const s of D.STRUCTURES_3D) {
  if (s.schematic) continue; // nerve tubes: built in the viewer, no mesh file
  const key = (s.rg || "ul") + "-" + s.layer;
  (groups[key] = groups[key] || []).push(s);
}
for (const [key, list] of Object.entries(groups)) {
  if (only && !only.has(key)) continue;
  const t = Date.now();
  const r = await buildGroup(key, list);
  manifest.files[key] = r;
  console.log(`${key.padEnd(10)} ${String(list.length).padStart(3)} structures  ${(r.rawKB / 1024).toFixed(1).padStart(6)} MB STL → ${(r.kb / 1024).toFixed(2).padStart(5)} MB glb  (${r.trisBefore} → ${r.trisAfter} triangles, ${((Date.now() - t) / 1000).toFixed(0)} s)`);
}
for (const k of Object.keys(manifest.files)) if (!groups[k]) delete manifest.files[k];
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
console.log("\nRegion totals:");
for (const rg of ["ul", "ll"]) {
  const fsx = Object.entries(manifest.files).filter(([k]) => k.startsWith(rg + "-")).map(([, v]) => v);
  console.log(`  ${rg}: ${(fsx.reduce((a, v) => a + v.rawKB, 0) / 1024).toFixed(1)} MB STL → ${(fsx.reduce((a, v) => a + v.kb, 0) / 1024).toFixed(2)} MB glb`);
}
