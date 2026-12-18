/* Copies the static site (repository root) into app/www for the Android app, bundles the
   three.js modules the 3D viewer needs, and marks the page as the app build so it makes no
   network calls. Usage: node scripts/build-www.mjs [--version 1.2.3] */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.resolve(app, "..");
const www = path.join(app, "www");
const vi = process.argv.indexOf("--version");
const version = vi > 0 ? process.argv[vi + 1].replace(/^v/, "") : null;

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });
const copy = (from, to = from) => fs.cpSync(path.join(site, from), path.join(www, to), { recursive: true });
["index.html", "manifest.json", "css", "js", "fonts", "icons"].forEach(f => copy(f));
fs.mkdirSync(path.join(www, "models"));
for (const f of fs.readdirSync(path.join(site, "models"))) if (/\.(glb|json)$/.test(f)) copy("models/" + f);

/* three.js: only the files viewer3d.js imports (and what they import) */
const three = path.join(app, "node_modules/three");
for (const f of ["build/three.module.js", "build/three.core.js", "examples/jsm/loaders/GLTFLoader.js",
  "examples/jsm/utils/BufferGeometryUtils.js", "examples/jsm/utils/SkeletonUtils.js",
  "examples/jsm/libs/meshopt_decoder.module.js", "examples/jsm/controls/OrbitControls.js", "LICENSE"]) {
  const to = path.join(www, "vendor/three", f);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(three, f), to);
}

/* mark the app build: bundled libraries, no service worker, import map for "three" */
const idx = path.join(www, "index.html");
let html = fs.readFileSync(idx, "utf8");
html = html.replace("<head>", `<head>
<script>window.AL_APP = true; window.AL_LOCAL_LIBS = true;</script>
<script type="importmap">{ "imports": { "three": "./vendor/three/build/three.module.js" } }</script>`);
fs.writeFileSync(idx, html);
if (version) fs.writeFileSync(path.join(www, "js/version.js"), `window.AL_VERSION = ${JSON.stringify(version)};\n`);

/* nothing in the bundle may load code from the network */
const remote = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) return walk(p);
  if (!/\.(js|html|css)$/.test(e.name) || p.includes("vendor")) return;
  const s = fs.readFileSync(p, "utf8");
  for (const m of s.matchAll(/(?:src|href)=["'](https?:[^"']+)|url\((https?:[^)]+)\)|import\((["'`])https?:/g))
    if (m[0].startsWith("src") || m[0].startsWith("url") || m[0].startsWith("import")) remote.push(path.relative(www, p) + ": " + m[0]);
});
walk(www);
if (remote.length) { console.error("Remote resources found:\n" + remote.join("\n")); process.exit(1); }
const size = d => fs.readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`www ready${version ? " (version " + version + ")" : ""}: ${(size(www) / 1048576).toFixed(1)} MB`);
