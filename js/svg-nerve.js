/* AnatomyLab · svg-nerve.js — brachial plexus, sensory maps, hand maps, deformities */
(function (g) {
"use strict";
const S = {};

/* ---------- Brachial plexus (clickable segments) ---------- */
S.plexus = function () {
  const seg = (id, paths, extra = "") =>
    `<g class="seg hit" data-seg="${id}">${paths.map(d => `<path d="${d}" class="edge" />`).join("")}${paths.map(d => `<path d="${d}" class="edge-hit" />`).join("")}${extra}</g>`;
  const node = (id, x, y, w, h, label, sub) =>
    `<g class="seg hit" data-seg="${id}"><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="9" class="pnode"/><text x="${x + w / 2}" y="${y + 1}" text-anchor="middle" class="ptxt">${label}</text>${sub ? `<text x="${x + w / 2}" y="${y + 13}" text-anchor="middle" class="psub">${sub}</text>` : ""}</g>`;
  const div = (id, y, ant) =>
    `<g class="seg hit" data-seg="${id}"><circle cx="450" cy="${y}" r="9" class="pdiv ${ant ? "ant" : "post"}"/><circle cx="450" cy="${y}" r="22" class="edge-hit"/><text x="450" y="${y - 14}" text-anchor="middle" class="lbl-xs">${ant ? "ant" : "post"}</text></g>`;

  let out = `<svg viewBox="0 0 940 560" xmlns="http://www.w3.org/2000/svg" id="plexus-svg">
  <style>
    .edge{fill:none;stroke:var(--nerve);stroke-width:6;stroke-linecap:round;opacity:.9}
    .edge-hit{fill:none;stroke:transparent;stroke-width:30;stroke-linecap:round}
    .pnode{fill:var(--sv-fill);stroke:var(--nerve);stroke-width:1.6}
    .ptxt{fill:var(--nerve);font-size:13px;font-weight:700}
    .psub{fill:var(--muted);font-size:8.5px}
    .pdiv.ant{fill:var(--nerve)}.pdiv.post{fill:var(--nerve-d)}
    .colhead{fill:var(--faint);font-size:11px;font-weight:700;letter-spacing:2px}
    .minor{fill:none;stroke:var(--nerve-d);stroke-width:2.5;stroke-dasharray:4 3;opacity:.8}
    .seg.lesion-site .edge{stroke:var(--artery)}
    .seg.lesion-site .pnode{stroke:var(--artery);stroke-width:2.5}
    .seg.affected .edge{stroke:var(--artery)}
  </style>
  <text x="70" y="30" text-anchor="middle" class="colhead">ROOTS</text>
  <text x="270" y="30" text-anchor="middle" class="colhead">TRUNKS</text>
  <text x="450" y="30" text-anchor="middle" class="colhead">DIVISIONS</text>
  <text x="640" y="30" text-anchor="middle" class="colhead">CORDS</text>
  <text x="868" y="30" text-anchor="middle" class="colhead">BRANCHES</text>`;

  /* edges first (under nodes) */
  out += seg("root-c5", ["M104,96 C165,96 172,132 228,132"]);
  out += seg("root-c6", ["M104,184 C165,184 172,148 228,148"]);
  out += seg("root-c7", ["M104,260 C165,260 172,260 228,260"]);
  out += seg("root-c8", ["M104,336 C165,336 172,372 228,372"]);
  out += seg("root-t1", ["M104,424 C165,424 172,388 228,388"]);
  out += seg("trunk-upper", ["M312,132 C372,132 392,110 441,110", "M312,148 C372,148 392,170 441,170"]);
  out += seg("trunk-middle", ["M312,252 C372,252 392,230 441,230", "M312,268 C372,268 392,290 441,290"]);
  out += seg("trunk-lower", ["M312,372 C372,372 392,350 441,350", "M312,388 C372,388 392,410 441,410"]);
  out += seg("div-u-a", ["M459,110 C520,110 532,162 592,162"]);
  out += seg("div-m-a", ["M459,230 C520,230 532,178 592,178"]);
  out += seg("div-u-p", ["M459,170 C532,170 532,280 592,280"]);
  out += seg("div-m-p", ["M459,290 C532,290 532,290 592,290"]);
  out += seg("div-l-p", ["M459,410 C532,410 532,300 592,300"]);
  out += seg("div-l-a", ["M459,350 C520,350 532,410 592,410"]);
  out += seg("br-mc", ["M688,162 C748,162 756,80 806,80"]);
  out += seg("br-median-lat", ["M688,178 C736,178 748,166 780,166", "M780,166 C792,166 796,172 806,172"]);
  out += seg("br-median-med", ["M688,402 C748,402 756,180 780,180", "M780,180 C792,180 796,172 806,172"]);
  out += seg("br-axillary", ["M688,282 C744,282 752,262 806,262"]);
  out += seg("br-radial", ["M688,298 C744,298 752,332 806,332"]);
  out += seg("br-ulnar", ["M688,410 C744,410 756,452 806,452"]);
  /* minor named branches */
  out += seg("br-suprascap", ["M270,122 C270,100 270,88 270,72"], `<text x="278" y="78" class="lbl-s">Suprascapular n.</text>`);
  out += `<g class="seg hit" data-seg="br-longthoracic">
    <path d="M36,108 L22,112 M36,188 L22,190 M36,268 L22,268 M22,112 L22,478" class="minor"/>
    <path d="M36,108 L22,112 M36,188 L22,190 M36,268 L22,268 M22,112 L22,478" class="edge-hit"/>
    <path d="M17,470 L22,482 L27,470" fill="none" stroke="var(--nerve-d)" stroke-width="2.5"/>
    <text x="34" y="500" class="lbl-s">Long thoracic n. (C5–7) → serratus anterior</text></g>`;
  out += `<path d="M104,88 C140,76 152,66 178,58" class="minor"/><text x="182" y="56" class="lbl-xs">Dorsal scapular n. (C5)</text>`;
  out += `<path d="M244,122 C240,104 238,96 236,86" class="minor"/><text x="230" y="94" text-anchor="end" class="lbl-xs">N. to subclavius</text>`;
  out += `<path d="M620,152 C616,136 614,128 612,118" class="minor"/><text x="560" y="112" class="lbl-xs">Lat. pectoral n.</text>`;
  out += `<path d="M620,428 C616,444 614,452 612,462" class="minor"/><text x="556" y="476" class="lbl-xs">Med. pectoral n.</text>`;
  out += `<path d="M660,308 C664,330 666,342 668,354" class="minor"/><text x="600" y="368" class="lbl-xs">Subscapular nn. + thoracodorsal</text>`;

  /* nodes */
  out += node("root-c5", 36, 100, 68, 32, "C5");
  out += node("root-c6", 36, 180, 68, 32, "C6");
  out += node("root-c7", 36, 260, 68, 32, "C7");
  out += node("root-c8", 36, 340, 68, 32, "C8");
  out += node("root-t1", 36, 420, 68, 32, "T1");
  out += node("trunk-upper", 228, 140, 84, 40, "Upper", "C5–C6");
  out += node("trunk-middle", 228, 260, 84, 40, "Middle", "C7");
  out += node("trunk-lower", 228, 380, 84, 40, "Lower", "C8–T1");
  out += div("div-u-a", 110, true); out += div("div-u-p", 170, false);
  out += div("div-m-a", 230, true); out += div("div-m-p", 290, false);
  out += div("div-l-a", 350, true); out += div("div-l-p", 410, false);
  out += node("cord-lateral", 592, 170, 96, 40, "Lateral", "C5–C7");
  out += node("cord-posterior", 592, 290, 96, 40, "Posterior", "C5–T1");
  out += node("cord-medial", 592, 410, 96, 40, "Medial", "C8–T1");
  out += node("br-mc", 806, 80, 124, 32, "Musculocutaneous");
  out += node("br-median-lat", 806, 172, 124, 32, "Median");
  out += node("br-axillary", 806, 262, 124, 32, "Axillary");
  out += node("br-radial", 806, 332, 124, 32, "Radial");
  out += node("br-ulnar", 806, 452, 124, 32, "Ulnar");
  out += `<text x="470" y="545" text-anchor="middle" class="lbl-s">Click any root, trunk, division, cord or branch — or pick a classic lesion below. “5 roots → 3 trunks → 6 divisions → 3 cords → 5 branches”</text>`;
  out += `</svg>`;
  return out;
};

/* ---------- Upper-limb sensory maps (anterior + posterior) ---------- */
S.sensoryMaps = function () {
  const outline = "M100,38 C130,20 175,24 196,48 C208,64 212,92 208,120 C204,152 200,178 198,205 C198,225 196,250 192,278 C189,305 186,325 184,342 L186,352 C196,356 206,368 206,382 C206,398 194,408 178,408 C160,410 146,402 142,388 L140,345 C136,320 132,295 130,272 C127,248 124,225 124,205 C120,178 114,150 110,120 C106,95 96,62 100,38 Z";
  const zone = (id, d, lbl, lx, ly) => `<path d="${d}" class="zone" data-zone="${id}" clip-path="url(#clipArm)"/>` + (lx > 0 ? `<text x="${lx}" y="${ly}" class="zone-lbl" data-lbl="${id}" text-anchor="middle">${lbl}</text>` : "");
  const antZones =
    zone("arm-ant-c5", "M150,28 L216,28 L216,206 L158,206 C154,150 150,90 150,28 Z", "C5", 186, 130) +
    zone("arm-ant-c6", "M158,206 L216,206 L216,412 L168,412 C164,340 160,272 158,206 Z", "C6", 190, 300) +
    zone("arm-ant-c7", "M136,206 L158,206 L168,412 L142,412 Z", "C7", 152, 330) +
    zone("arm-ant-c8", "M116,206 L136,206 L142,412 L116,412 Z", "C8", 127, 300) +
    zone("arm-ant-t1", "M94,112 L150,112 L150,206 L116,206 C108,175 100,140 94,112 Z", "T1", 122, 165) +
    zone("arm-ant-t2", "M94,28 L150,28 L150,112 L94,112 Z", "T2", 120, 75) +
    zone("n-badge", "M175,78 a17,17 0 1,0 34,0 a17,17 0 1,0 -34,0", "badge", 192, 122) +
    zone("n-lat-forearm", "M158,206 L214,206 L208,346 L162,346 Z", "lat. forearm", 186, 280) +
    zone("n-med-forearm", "M118,206 L142,206 L142,346 L124,346 Z", "med. forearm", 131, 280) +
    zone("n-med-arm", "M96,122 L132,122 L132,206 L116,206 Z", "med. arm", 114, 170) +
    zone("n-icb", "M94,40 L130,40 L130,122 L96,122 Z", "ICB (T2)", 112, 85);
  const postZones =
    zone("arm-post-c5", "M150,28 L216,28 L216,206 L158,206 C154,150 150,90 150,28 Z", "C5", 0, 0) +
    zone("arm-post-c6", "M158,206 L216,206 L216,412 L168,412 C164,340 160,272 158,206 Z", "C6", 0, 0) +
    zone("arm-post-c7", "M136,206 L158,206 L168,412 L142,412 Z", "C7", 0, 0) +
    zone("arm-post-c8", "M116,206 L136,206 L142,412 L116,412 Z", "C8", 0, 0) +
    zone("arm-post-t1", "M94,112 L150,112 L150,206 L116,206 C108,175 100,140 94,112 Z", "T1", 0, 0) +
    zone("n-post-arm", "M118,58 L188,58 L188,206 L118,206 Z", "post. arm (radial)", 0, 0) +
    zone("n-post-forearm", "M128,206 L188,206 L188,346 L132,346 Z", "post. forearm (radial)", 0, 0) +
    zone("n-badge", "M175,78 a17,17 0 1,0 34,0 a17,17 0 1,0 -34,0", "badge", 0, 0);
  return `<svg viewBox="0 0 600 440" xmlns="http://www.w3.org/2000/svg" id="sensory-svg">
  <style>
    .sil{fill:var(--sv-fill);stroke:var(--sv-line);stroke-width:2}
    .zone{fill:var(--sv-tint2);stroke:var(--sv-tint);stroke-width:1;stroke-dasharray:3 3;transition:fill .3s}
    .zone-lbl{fill:var(--red);font-size:9.5px;font-weight:700;opacity:0;transition:opacity .3s;pointer-events:none}
    .zone-lbl.show{opacity:1}
    .orient{fill:var(--faint);font-size:10px;letter-spacing:1px}
  </style>
  <defs><clipPath id="clipArm"><path d="${outline}"/></clipPath></defs>
  <text x="150" y="20" text-anchor="middle" class="orient">ANTERIOR (right limb)</text>
  <text x="410" y="20" text-anchor="middle" class="orient">POSTERIOR (right limb)</text>
  <path d="${outline}" class="sil"/>
  ${antZones}
  <text x="88" y="210" class="orient" text-anchor="end">medial</text>
  <text x="222" y="210" class="orient">lateral</text>
  <g transform="translate(560,0) scale(-1,1)">
    <path d="${outline}" class="sil"/>
    ${postZones}
  </g>
  <text x="338" y="210" class="orient" text-anchor="end">lateral</text>
  <text x="472" y="210" class="orient">medial</text>
  <text x="150" y="432" text-anchor="middle" class="lbl-s">elbow ≈ y205 · wrist ≈ y345</text>
  <text x="410" y="432" text-anchor="middle" class="lbl-s">dermatomes + cutaneous nerve fields</text>
  </svg>`;
};

/* ---------- Hand sensory maps (palmar + dorsal) ---------- */
S.handMaps = function () {
  const z = (id, d) => `<path d="${d}" class="hzone" data-zone="${id}"/>`;
  /* palmar, right hand, thumb on viewer right */
  const palmar =
    z("h-palm-med", "M60,205 C60,192 66,185 78,185 L146,185 L146,375 L100,375 C74,375 60,350 60,320 Z") +
    z("h-palm-lat", "M146,185 L214,185 C226,185 232,192 232,205 L232,300 C232,345 214,375 180,375 L146,375 Z") +
    z("h-pal-uln-digits", "M62,122 C62,112 70,105 79,105 C88,105 96,112 96,122 L96,190 L62,190 Z") +
    z("h-pal-uln-digits", "M100,88 C100,78 108,70 119,70 L119,190 L100,190 Z") +
    z("h-pal-med-digits", "M119,70 C130,70 138,78 138,88 L138,190 L119,190 Z") +
    z("h-pal-med-digits", "M142,68 C142,58 150,50 161,50 C172,50 180,58 180,68 L180,190 L142,190 Z") +
    z("h-pal-med-digits", "M184,90 C184,80 192,72 202,72 C212,72 220,80 220,90 L220,190 L184,190 Z") +
    z("h-pal-med-digits", "M232,296 C248,278 264,250 272,222 C278,202 292,196 302,206 C312,216 308,234 300,252 C288,280 270,308 252,326 C244,318 236,308 232,296 Z");
  /* dorsal, right hand, thumb on viewer left (offset +330) */
  const dorsal =
    z("h-dor-rad", "M390,205 C390,192 396,185 408,185 L476,185 L476,375 L430,375 C404,375 390,345 390,300 Z") +
    z("h-dor-uln", "M476,185 L544,185 C556,185 562,192 562,205 L562,320 C562,350 548,375 522,375 L476,375 Z") +
    z("h-dor-rad", "M392,115 L428,115 L428,190 L392,190 Z") +
    z("h-dor-med-tips", "M392,90 C392,78 400,72 410,72 C420,72 428,78 428,90 L428,115 L392,115 Z") +
    z("h-dor-rad", "M432,115 L470,115 L470,190 L432,190 Z") +
    z("h-dor-med-tips", "M432,68 C432,58 440,50 451,50 C462,50 470,58 470,68 L470,115 L432,115 Z") +
    z("h-dor-rad", "M474,115 L493,115 L493,190 L474,190 Z") +
    z("h-dor-uln", "M493,115 L512,115 L512,190 L493,190 Z") +
    z("h-dor-med-tips", "M474,88 C474,78 482,70 493,70 L493,115 L474,115 Z") +
    z("h-dor-uln", "M493,70 C504,70 512,78 512,88 L512,115 L493,115 Z") +
    z("h-dor-uln", "M516,122 C516,112 524,105 533,105 C542,105 550,112 550,122 L550,190 L516,190 Z") +
    `<g transform="translate(392,292) rotate(-35)">
      <path d="M-19,2 L-19,-58 L19,-58 L19,2 Z" class="hzone" data-zone="h-dor-rad"/>
      <path d="M-19,-58 L-19,-93 C-19,-104 -10,-112 0,-112 C10,-112 19,-104 19,-93 L19,-58 Z" class="hzone" data-zone="h-dor-med-tips"/>
    </g>`;
  return `<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" id="hand-svg">
  <style>
    .hzone{fill:var(--sv-fill);stroke:var(--sv-line);stroke-width:1.6;transition:fill .3s;stroke-linejoin:round}
    .orient{fill:var(--faint);font-size:10px;letter-spacing:1px}
    .htxt{fill:var(--faint);font-size:9px}
  </style>
  <text x="160" y="24" text-anchor="middle" class="orient">PALMAR (right hand)</text>
  <text x="460" y="24" text-anchor="middle" class="orient">DORSAL (right hand)</text>
  ${palmar}${dorsal}
  <text x="100" y="395" text-anchor="middle" class="htxt">ulnar side</text>
  <text x="220" y="395" text-anchor="middle" class="htxt">median side</text>
  <text x="420" y="395" text-anchor="middle" class="htxt">radial side</text>
  <text x="530" y="395" text-anchor="middle" class="htxt">ulnar side</text>
  <text x="300" y="414" text-anchor="middle" class="lbl-s">dorsal fingertips (nail beds) of lateral 3½ digits = MEDIAN · dorsum elsewhere = radial / ulnar</text>
  </svg>`;
};

/* ---------- Deformity illustrations ---------- */
S.deformity = function (id) {
  const wrap = (inner) => `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" class="deform-svg">
  <style>.ln{fill:none;stroke:var(--text2);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .ln2{fill:none;stroke:var(--faint);stroke-width:2;stroke-linecap:round}
  .dash{fill:none;stroke:var(--faint);stroke-width:2;stroke-dasharray:5 4}
  .acc{fill:none;stroke:var(--artery);stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round}
  .acc2{fill:none;stroke:var(--artery);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
  .joint{fill:var(--artery)}.dlbl{fill:var(--muted);font-size:9.5px}.dlblr{fill:var(--artery);font-size:9.5px;font-weight:700}
  .lead{stroke:var(--faint);stroke-width:1;fill:none}</style>${inner}</svg>`;
  const D = {
    "waiters-tip": wrap(`
      <circle cx="66" cy="28" r="13" class="ln2"/><path d="M66,41 L66,150" class="ln2"/>
      <path d="M80,50 C86,52 88,58 88,66 L86,108" class="ln"/>
      <path d="M74,52 C76,60 78,80 78,108" class="ln"/>
      <path d="M78,108 L76,148 M86,108 L84,148" class="ln"/>
      <path d="M76,148 C76,158 82,164 92,164 C100,164 104,158 102,150" class="acc"/>
      <path d="M84,148 C84,154 88,158 94,158" class="acc2"/>
      <path d="M126,58 L92,60" class="lead"/><text x="130" y="56" class="dlbl">arm adducted +</text><text x="130" y="68" class="dlbl">medially rotated</text>
      <path d="M126,110 L90,110" class="lead"/><text x="130" y="113" class="dlbl">elbow extended</text>
      <path d="M126,136 L88,138" class="lead"/><text x="130" y="139" class="dlbl">forearm pronated</text>
      <text x="130" y="164" class="dlblr">wrist flexed — the “tip”</text>
      <text x="16" y="206" class="dlbl">Upper trunk (C5–C6) · grasp (C8–T1) INTACT</text>`),
    "claw": wrap(`
      <path d="M14,96 L96,96 M14,124 L96,124" class="ln"/>
      <path d="M96,92 L142,92 C150,92 154,98 154,106 L154,114 C154,122 150,128 142,128 L96,128" class="ln"/>
      <path d="M154,100 L204,97" class="ln2" opacity=".55"/>
      <path d="M154,112 L186,86 L206,108 L199,128" class="acc"/>
      <circle cx="186" cy="86" r="3.5" class="joint"/><circle cx="206" cy="108" r="3.5" class="joint"/>
      <path d="M154,121 L180,102 L197,121 L191,136" class="acc2"/>
      <path d="M186,82 L186,66 L196,66" class="lead"/><text x="200" y="69" class="dlblr">MCP hyperextended</text>
      <path d="M210,108 L222,108" class="lead"/><text x="226" y="111" class="dlblr">IP flexed</text>
      <text x="150" y="150" class="dlbl">ring + little (ulnar)</text>
      <text x="16" y="206" class="dlbl">Claw at REST · worse with wrist-level lesion (ulnar paradox)</text>`),
    "wrist-drop": wrap(`
      <path d="M14,82 L130,82 M14,108 L130,108" class="ln"/>
      <path d="M130,82 C142,84 148,92 148,102 L144,140" class="acc"/>
      <path d="M130,108 C138,110 140,116 140,124 L138,140" class="acc2"/>
      <path d="M144,140 C142,152 134,158 126,156" class="acc"/>
      <path d="M138,140 C136,148 130,152 124,150" class="acc2"/>
      <path d="M130,95 L200,95" class="dash"/><text x="204" y="98" class="dlbl">normal axis</text>
      <text x="158" y="140" class="dlblr">wrist + fingers hang</text>
      <text x="158" y="152" class="dlblr">flexed (extensors out)</text>
      <text x="16" y="206" class="dlbl">Radial palsy · grip weak without wrist-extension synergy</text>`),
    "finger-drop": wrap(`
      <path d="M14,82 L140,82 M14,108 L140,108" class="ln"/>
      <path d="M140,82 L188,76 M140,108 L188,102" class="ln"/>
      <path d="M188,76 C194,88 192,100 186,110 C182,118 174,122 168,120" class="acc"/>
      <path d="M188,90 C192,98 190,106 186,112" class="acc2"/>
      <text x="150" y="56" class="dlbl">wrist extends (ECRL alive)</text>
      <text x="196" y="128" class="dlblr">fingers drop at MCPs</text>
      <text x="16" y="206" class="dlbl">PIN lesion · NO sensory loss · radial deviation on extension</text>`),
    "benediction": wrap(`
      <path d="M76,190 L76,120 C76,110 84,104 94,104 L162,104 C172,104 180,110 180,120 L180,190" class="ln"/>
      <path d="M92,104 L92,44 C92,36 98,32 104,32 C110,32 116,36 116,44 L116,104" class="acc"/>
      <path d="M124,104 L124,38 C124,30 130,26 136,26 C142,26 148,30 148,38 L148,104" class="acc"/>
      <path d="M156,104 C156,90 162,82 170,82 C178,82 182,90 180,98 C178,104 172,108 166,108" class="ln"/>
      <path d="M172,108 C176,98 182,92 188,92 C194,92 196,98 194,104" class="ln2"/>
      <path d="M76,140 C90,134 104,136 112,144" class="ln2"/>
      <text x="196" y="44" class="dlblr">index + middle stay</text>
      <text x="196" y="56" class="dlblr">extended on making a fist</text>
      <text x="196" y="96" class="dlbl">ring + little flex</text>
      <text x="196" y="108" class="dlbl">(ulnar intact)</text>
      <text x="16" y="206" class="dlbl">Proximal median palsy · “blessing” on EFFORT, near-normal at rest</text>`),
    "ape": wrap(`
      <path d="M76,190 L76,112 C76,102 84,96 94,96 L162,96 C172,96 180,102 180,112 L180,190" class="ln"/>
      <path d="M84,96 L84,48 C84,40 90,36 96,36 C102,36 108,40 108,48 L108,96" class="ln"/>
      <path d="M112,96 L112,38 C112,30 118,26 124,26 C130,26 136,30 136,38 L136,96" class="ln"/>
      <path d="M140,96 L140,46 C140,38 146,34 152,34 C158,34 164,38 164,46 L164,96" class="ln"/>
      <path d="M168,96 L168,60 C168,52 173,48 178,48 C183,48 188,52 188,60 L188,96" class="ln2"/>
      <path d="M180,152 L216,132 C224,128 228,134 224,142 L198,168" class="ln"/>
      <path d="M180,118 C198,112 208,124 204,142" class="dash"/>
      <text x="204" y="104" class="dlblr">thenar wasted</text>
      <text x="204" y="116" class="dlbl">(normal bulge dashed)</text>
      <text x="204" y="180" class="dlblr">thumb adducted,</text>
      <text x="204" y="192" class="dlblr">cannot oppose</text>
      <text x="16" y="208" class="dlbl">LOAF out · advanced carpal tunnel / median palsy</text>`),
    "winged": wrap(`
      <path d="M56,18 C46,60 46,120 56,168 M264,18 C274,60 274,120 264,168" class="ln2"/>
      <path d="M56,40 L264,40 M56,72 L264,72 M56,104 L264,104 M56,136 L264,136" class="ln2" opacity=".3"/>
      <path d="M160,18 L160,168" class="ln2"/>
      <path d="M84,50 L128,58 L120,120 L88,104 Z" class="ln"/>
      <path d="M196,58 L240,50 L236,104 L204,120 Z" class="ln"/>
      <path d="M196,58 L204,120 L188,110 L186,66 Z" fill="var(--artery)" opacity=".28"/>
      <path d="M196,58 L204,120" class="acc"/>
      <path d="M240,50 L252,44" class="lead"/>
      <text x="160" y="150" text-anchor="middle" class="dlblr">medial border lifts off thorax (wall-push)</text>
      <text x="106" y="136" text-anchor="middle" class="dlbl">normal</text>
      <text x="220" y="136" text-anchor="middle" class="dlblr">winged</text>
      <text x="16" y="206" class="dlbl">Long thoracic n. → serratus out · cannot abduct above 90°</text>`),
    "foot-drop": wrap(`
      <path d="M118,14 L114,118 M146,14 L144,118" class="ln"/>
      <path d="M114,118 C112,130 116,138 126,144 L166,166" class="acc"/>
      <path d="M166,166 C174,170 182,168 184,162" class="acc"/>
      <path d="M144,118 C144,130 148,136 156,140" class="acc2"/>
      <path d="M126,144 L186,144" class="dash"/><text x="190" y="147" class="dlbl">normal position</text>
      <text x="190" y="118" class="dlblr">foot plantarflexed</text>
      <text x="190" y="130" class="dlbl">+ inverted (evertors out)</text>
      <text x="16" y="206" class="dlbl">Common fibular @ fibular neck · high-stepping (steppage) gait</text>`),
    "horner": wrap(`
      <ellipse cx="160" cy="92" rx="66" ry="80" class="ln2"/>
      <path d="M116,78 C124,70 140,70 148,78" class="ln"/>
      <path d="M116,78 C124,86 140,86 148,78" class="ln"/>
      <circle cx="132" cy="78" r="7" class="ln"/><circle cx="132" cy="78" r="2.5" fill="var(--text2)"/>
      <path d="M172,74 C180,68 196,68 204,74" class="acc"/>
      <path d="M172,74 C180,78 196,78 204,74" class="acc"/>
      <circle cx="188" cy="74" r="5" class="acc"/><circle cx="188" cy="74" r="1.4" fill="var(--artery)"/>
      <path d="M160,92 L156,116 L166,118" class="ln2"/>
      <path d="M138,142 C150,150 170,150 182,142" class="ln2"/>
      <path d="M188,68 L200,52 L212,52" class="lead"/><text x="216" y="55" class="dlblr">ptosis + miosis</text>
      <text x="160" y="192" text-anchor="middle" class="dlbl">+ anhidrosis · IPSILATERAL · T1 sympathetic loss</text>
      <text x="160" y="206" text-anchor="middle" class="dlbl">Klumpke / Pancoast / root avulsion</text>`),
    "flat-shoulder": wrap(`
      <path d="M36,58 L118,50" class="ln2"/>
      <path d="M118,50 C150,46 170,58 176,82 L180,140" class="dash"/>
      <path d="M118,50 L166,62 L170,140" class="acc"/>
      <circle cx="168" cy="94" r="13" class="ln2"/>
      <path d="M168,107 L172,178" class="ln2"/>
      <text x="196" y="58" class="dlbl">normal rounded</text>
      <text x="196" y="70" class="dlbl">deltoid (dashed)</text>
      <text x="196" y="92" class="dlblr">flat contour —</text>
      <text x="196" y="104" class="dlblr">deltoid wasted</text>
      <text x="196" y="122" class="dlbl">acromion prominent</text>
      <text x="16" y="206" class="dlbl">Axillary n. palsy · badge-area numbness · weak abduction 15–90°</text>`)
  };
  return D[id] || D["wrist-drop"];
};

g.SVG = Object.assign(g.SVG || {}, S);
})(typeof window !== "undefined" ? window : globalThis);
