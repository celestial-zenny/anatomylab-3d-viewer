/* Draws the app icon and splash screen (paper background, oxblood bone mark) and writes every
   Android size into app/android, plus the website's icons/icon-192.png and icon-512.png.
   Run once after changing the design: node scripts/make-icons.mjs (needs the sharp dev dependency). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const res = path.join(app, "android/app/src/main/res");
const PAPER = "#f6f1e7", INK = "#8a2c1d", RULE = "#c9bca4";

/* a long bone, drawn on a 100 x 100 grid, tilted like a plate in an atlas */
const bone = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s / 100}) rotate(-40) translate(-50 -50)" fill="${INK}">
  <circle cx="41" cy="14" r="11"/><circle cx="59" cy="14" r="11"/>
  <circle cx="41" cy="86" r="11"/><circle cx="59" cy="86" r="11"/>
  <rect x="42" y="16" width="16" height="68" rx="3"/>
</g>`;
/* full icon: paper square, thin ruled frame, bone */
const icon = n => `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="${PAPER}"/>
  <rect x="9" y="9" width="82" height="82" fill="none" stroke="${RULE}" stroke-width="1.2"/>
  ${bone(50, 50, 62)}</svg>`;
/* adaptive icon foreground: transparent, mark inside the 66% safe zone */
const fg = n => `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 100 100">${bone(50, 50, 44)}</svg>`;
const round = n => `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="50" fill="${PAPER}"/><circle cx="50" cy="50" r="42" fill="none" stroke="${RULE}" stroke-width="1.2"/>${bone(50, 50, 56)}</svg>`;
/* splash: paper, small mark in the middle, ruled line under it */
const splash = (w, h) => { const m = Math.min(w, h); return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${PAPER}"/>
  <g transform="translate(${w / 2 - m * 0.14} ${h / 2 - m * 0.16}) scale(${m * 0.28 / 100})">${bone(50, 50, 100)}</g>
  <rect x="${w / 2 - m * 0.12}" y="${h / 2 + m * 0.16}" width="${m * 0.24}" height="${Math.max(1, m * 0.004)}" fill="${RULE}"/></svg>`; };

const png = (svg, file) => { fs.mkdirSync(path.dirname(file), { recursive: true }); return sharp(Buffer.from(svg)).png().toFile(file); };
const DPI = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const jobs = [];
for (const [d, k] of Object.entries(DPI)) {
  jobs.push(png(icon(48 * k), `${res}/mipmap-${d}/ic_launcher.png`));
  jobs.push(png(round(48 * k), `${res}/mipmap-${d}/ic_launcher_round.png`));
  jobs.push(png(fg(108 * k), `${res}/mipmap-${d}/ic_launcher_foreground.png`));
  jobs.push(png(splash(320 * k, 480 * k), `${res}/drawable-port-${d}/splash.png`));
  jobs.push(png(splash(480 * k, 320 * k), `${res}/drawable-land-${d}/splash.png`));
}
jobs.push(png(splash(480, 800), `${res}/drawable/splash.png`));
jobs.push(png(icon(192), path.join(app, "../icons/icon-192.png")));
jobs.push(png(icon(512), path.join(app, "../icons/icon-512.png")));
jobs.push(png(icon(1024), path.join(app, "assets/icon-1024.png")));
jobs.push(png(splash(1080, 1920), path.join(app, "assets/splash-preview.png")));
await Promise.all(jobs);
fs.writeFileSync(`${res}/values/ic_launcher_background.xml`, `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${PAPER.toUpperCase()}</color>\n</resources>\n`);
console.log(`wrote ${jobs.length} images`);
