/* Render SVG generators to PNG for visual QA */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");
const root = path.join(__dirname, "..");
for (const f of ["svg-regions.js", "svg-nerve.js", "svg-vasc.js"]) {
  const p = path.join(root, "js", f);
  if (fs.existsSync(p)) require(p);
}
const SVG = globalThis.SVG;
const outDir = path.join(__dirname, "renders");
fs.mkdirSync(outDir, { recursive: true });
(async () => {
  const jobs = process.argv.slice(2); // e.g. plexus sensoryMaps handMaps deformity:claw
  for (const job of jobs) {
    const [fn, arg] = job.split(":");
    if (!SVG[fn]) { console.log("MISSING", fn); continue; }
    let svg = arg ? SVG[fn](arg) : SVG[fn]();
    // wrap with dark bg for readability
    svg = svg.replace(/<svg /, '<svg style="background:#0d1526" ');
    const file = path.join(outDir, job.replace(/[:/]/g, "_") + ".png");
    try {
      await sharp(Buffer.from(svg), { density: 110 }).resize({ width: 1100 }).png().toFile(file);
      console.log("OK", file);
    } catch (e) { console.log("ERR", job, e.message); }
  }
})();
