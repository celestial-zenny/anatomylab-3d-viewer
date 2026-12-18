/* AnatomyLab · svg-vasc.js — anastomosis networks (animated flow), skull, body map */
(function (g) {
"use strict";
const S = {};
const E = (id, d, w) => `<g class="vessel-g" data-edge="${id}"><path d="${d}" class="vessel flow" stroke-width="${w || 6}"/><path d="${d}" class="vessel-hit"/></g>`;
const X = (id, x, y) => `<g class="xmark" data-xfor="${id}" style="display:none"><path d="M${x - 9},${y - 9} L${x + 9},${y + 9} M${x + 9},${y - 9} L${x - 9},${y + 9}" stroke="var(--artery)" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="var(--artery)" stroke-width="2" stroke-dasharray="3 3"/></g>`;
const N = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 5}" fill="var(--artery)" stroke="var(--sv-fill)" stroke-width="2"/>`;
const L = (x, y, t, a) => `<text x="${x}" y="${y}" class="vlbl" text-anchor="${a || "start"}">${t}</text>`;
const base = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="net-svg">
<style>
.vessel{fill:none;stroke:var(--artery);stroke-linecap:round;stroke-linejoin:round}
.vessel-hit{fill:none;stroke:transparent;stroke-width:18}
.vlbl{fill:var(--muted);font-size:11px}
.vlbl-b{fill:var(--text2);font-size:12px;font-weight:700}
.ghostb{fill:var(--bone);opacity:.14}
.ghostm{fill:var(--muscle);opacity:.14}
.net-svg .occluded{stroke:var(--sv-line)!important;stroke-dasharray:3 5!important;animation:none!important;opacity:.85}
.net-svg .collat{stroke:var(--green)!important;filter:drop-shadow(0 0 4px var(--green))}
</style>${inner}</svg>`;

/* ---------- Scapular anastomosis ---------- */
S.netScapular = () => base("0 0 680 480", `
  <path class="ghostb" d="M140,150 L420,140 L424,154 L144,164 Z"/>
  <path class="ghostb" d="M150,164 L410,156 L300,380 Z"/>
  ${L(150, 132, "Scapular spine")}${L(200, 330, "Infraspinous fossa")}
  ${E("axis-1", "M40,80 L180,88", 8)}
  ${E("axis-mid", "M180,88 C260,92 320,100 380,112", 8)}
  ${E("axillary-distal", "M380,112 C430,124 470,150 500,190 L520,260", 8)}
  ${E("thyrocerv", "M150,86 L150,58", 5)}
  ${E("suprascap", "M150,58 C200,70 250,90 290,120 C310,140 320,180 320,240", 5)}
  ${E("dorsal-scap", "M200,90 C180,130 170,200 175,280 C180,320 220,340 280,330", 5)}
  ${E("subscapular", "M450,140 C440,170 430,200 420,225", 5)}
  ${E("circumflex", "M420,225 C410,245 390,258 360,262 C345,264 332,264 322,262", 5)}
  ${N(180, 88)}${N(150, 86)}${N(200, 90)}${N(380, 112)}${N(450, 140)}${N(320, 260, 8)}
  ${X("axis-mid", 280, 96)}
  ${L(40, 66, "Subclavian a. (1st part)")}${L(158, 52, "Thyrocervical trunk")}
  ${L(240, 70, "Suprascapular a.")}${L(60, 250, "Dorsal scapular a.")}
  ${L(470, 120, "Axillary a. (3rd part)")}${L(452, 210, "Subscapular a.")}
  ${L(430, 258, "Circumflex scapular a.")}
  ${L(320, 290, "Scapular network", "middle")}
  ${L(340, 460, "Ligate the axis between thyrocervical trunk & subscapular → flow reverses through circumflex scapular", "middle")}`);

/* ---------- Elbow anastomosis ---------- */
S.netElbow = () => base("0 0 680 520", `
  <path class="ghostb" d="M320,20 L360,20 L364,240 L316,240 Z"/>
  <circle cx="250" cy="252" r="12" class="ghostb"/><circle cx="430" cy="252" r="12" class="ghostb"/>
  ${L(200, 240, "Medial epicondyle")}${L(440, 240, "Lateral epicondyle")}
  ${E("brachial-prox", "M340,30 L340,120", 8)}
  ${E("profunda", "M340,120 C380,130 410,140 430,155", 6)}
  ${E("radial-collat", "M430,155 C450,180 462,215 468,255", 5)}
  ${E("middle-collat", "M430,155 C415,190 405,230 400,280", 5)}
  ${E("sup-ulnar-collat", "M340,150 C310,175 285,210 268,250", 5)}
  ${E("inf-ulnar-collat", "M340,200 C320,225 300,255 285,290", 5)}
  ${E("brachial-distal", "M340,120 L340,265", 8)}
  ${E("radial-main", "M340,265 C380,290 420,320 440,370 L450,490", 7)}
  ${E("ulnar-main", "M340,265 C300,290 270,320 255,370 L245,490", 7)}
  ${E("radial-recur", "M445,330 C455,300 462,275 468,255", 4)}
  ${E("inteross-recur", "M370,360 C380,330 390,305 400,280", 4)}
  ${E("post-ulnar-recur", "M252,330 C258,300 263,275 268,250", 4)}
  ${E("ant-ulnar-recur", "M262,345 C270,320 278,305 285,290", 4)}
  ${E("inteross", "M300,300 L360,340", 4)}
  ${N(340, 120)}${N(340, 265, 6)}${N(468, 255)}${N(400, 280)}${N(268, 250)}${N(285, 290)}
  ${X("brachial-distal", 340, 245)}
  ${L(350, 60, "Brachial a.")}${L(436, 140, "Profunda brachii")}
  ${L(474, 220, "Radial collateral")}${L(408, 250, "Middle collateral")}
  ${L(120, 200, "Sup. ulnar collateral")}${L(120, 260, "Inf. ulnar collateral")}
  ${L(456, 420, "Radial a.")}${L(180, 420, "Ulnar a.")}
  ${L(470, 320, "Radial recurrent")}${L(380, 380, "Interosseous recurrent")}
  ${L(120, 330, "Ulnar recurrents (ant/post)")}
  ${L(340, 508, "Ligate brachial DISTAL to profunda brachii → recurrents reverse and refill radial + ulnar", "middle")}`);

/* ---------- Knee / genicular ---------- */
S.netKnee = () => base("0 0 680 540", `
  <path class="ghostb" d="M330,20 L390,20 L394,200 L326,200 Z"/>
  <path class="ghostb" d="M320,380 L400,380 L404,520 L316,520 Z"/>
  <ellipse cx="235" cy="290" rx="26" ry="34" class="ghostb"/>${L(190, 290, "Patella")}
  ${E("femoral", "M360,30 L360,150", 8)}
  ${E("desc-genicular", "M360,150 C330,175 300,205 275,240", 5)}
  ${E("lat-circ-desc", "M300,80 C270,130 255,190 252,250", 5)}
  ${E("popliteal-prox", "M360,150 C370,180 375,205 378,230", 8)}
  ${E("popliteal-mid", "M378,230 L378,320", 8)}
  ${E("popliteal-dist", "M378,320 C378,350 376,375 374,400", 8)}
  ${E("sup-med-gen", "M378,235 C340,245 310,255 285,265", 4)}
  ${E("sup-lat-gen", "M378,235 C420,245 450,255 470,265", 4)}
  ${E("inf-med-gen", "M378,320 C340,330 310,340 285,350", 4)}
  ${E("inf-lat-gen", "M378,320 C420,330 450,340 470,350", 4)}
  ${E("middle-gen", "M378,275 L420,275", 3)}
  ${E("ant-tibial", "M374,400 C350,430 330,460 320,500", 6)}
  ${E("ant-tib-recur", "M340,440 C320,410 300,380 285,350", 4)}
  ${E("tibioperoneal", "M374,400 C395,430 410,460 420,500", 6)}
  ${N(360, 150)}${N(378, 230)}${N(378, 320)}${N(374, 400, 6)}${N(265, 300, 7)}
  ${X("popliteal-mid", 378, 275)}
  ${L(370, 60, "Femoral a.")}${L(180, 170, "Descending genicular")}
  ${L(120, 120, "Lat. circumflex femoral (desc. br.)")}
  ${L(390, 210, "Popliteal a.")}${L(480, 250, "Sup. geniculars")}
  ${L(480, 340, "Inf. geniculars")}${L(424, 270, "Middle genicular")}
  ${L(250, 470, "Ant. tibial a.")}${L(430, 470, "Tibioperoneal trunk")}
  ${L(150, 400, "Ant. tibial recurrent")}
  ${L(340, 532, "Gradual occlusion → genicular collaterals enlarge · ACUTE occlusion → they can't (limb threat)", "middle")}`);

/* ---------- Wrist / palmar arches ---------- */
S.netWrist = () => base("0 0 680 520", `
  <path class="ghostb" d="M250,120 L262,120 L270,240 L256,240 Z M320,110 L334,110 L338,240 L324,240 Z M390,115 L404,115 L406,240 L392,240 Z M450,130 L462,130 L460,240 L448,240 Z"/>
  ${L(300, 100, "Metacarpals / digits", "middle")}
  ${E("ulnar-main", "M200,500 L200,380", 8)}
  ${E("ulnar-distal", "M200,380 L200,340", 8)}
  ${E("ulnar-cont", "M200,340 C205,320 210,300 218,280", 7)}
  ${E("sup-arch-med", "M218,280 C240,255 280,245 330,242", 6)}
  ${E("sup-arch-lat", "M330,242 C380,240 410,242 430,250", 6)}
  ${E("radial-main", "M480,500 L480,380", 8)}
  ${E("radial-distal", "M480,380 L480,340", 8)}
  ${E("radial-cont", "M480,340 C475,320 465,305 450,295", 7)}
  ${E("deep-arch", "M450,295 C410,285 360,282 310,285", 6)}
  ${E("deep-arch-med", "M310,285 C280,288 255,295 235,305", 5)}
  ${E("ulnar-deep", "M218,300 C225,300 230,302 235,305", 4)}
  ${E("radial-sup-palmar", "M478,355 C460,320 445,280 430,250", 4)}
  ${E("digitals", "M280,242 L275,150 M330,242 L330,140 M380,242 L385,150 M420,248 L430,160", 3)}
  ${E("princeps", "M460,300 L500,220", 3)}
  ${N(200, 380)}${N(480, 380)}${N(330, 242, 6)}${N(310, 285, 6)}
  ${X("ulnar-distal", 200, 360)}${X("radial-distal", 480, 360)}
  ${L(120, 460, "Ulnar a.")}${L(492, 460, "Radial a.")}
  ${L(240, 230, "SUPERFICIAL palmar arch (ulnar-dominant)")}
  ${L(320, 310, "DEEP palmar arch (radial-dominant)")}
  ${L(500, 200, "Princeps pollicis")}
  ${L(340, 508, "Allen test logic: occlude one → the other refills the arches in reverse IF the arch is complete", "middle")}`);

/* ---------- Circle of Willis ---------- */
S.netWillis = () => base("0 0 680 560", `
  <ellipse cx="340" cy="240" rx="255" ry="185" fill="var(--sv-fill)" opacity=".5"/>
  ${L(340, 90, "Cerebral hemispheres (base view)", "middle")}
  ${E("basilar", "M340,530 L340,430", 8)}
  ${E("vert-l", "M300,545 L340,500", 5)}${E("vert-r", "M380,545 L340,500", 5)}
  ${E("p1-l", "M340,430 C310,420 285,410 265,400", 6)}
  ${E("p1-r", "M340,430 C370,420 395,410 415,400", 6)}
  ${E("pca-l", "M265,400 C220,380 180,340 160,290", 6)}
  ${E("pca-r", "M415,400 C460,380 500,340 520,290", 6)}
  ${E("lica", "M240,500 C245,460 248,420 250,380 L250,350", 8)}
  ${E("rica", "M440,500 C435,460 432,420 430,380 L430,350", 8)}
  ${E("mca-l", "M250,350 C210,320 170,290 140,250", 7)}
  ${E("mca-r", "M430,350 C470,320 510,290 540,250", 7)}
  ${E("a1-l", "M250,350 C275,315 295,285 315,255", 6)}
  ${E("a1-r", "M430,350 C405,315 385,285 365,255", 6)}
  ${E("acomm", "M315,255 L365,255", 5)}
  ${E("aca-l", "M315,255 C320,220 325,190 330,160", 5)}
  ${E("aca-r", "M365,255 C360,220 355,190 350,160", 5)}
  ${E("pcomm-l", "M250,380 C255,390 260,395 265,400", 4)}
  ${E("pcomm-r", "M430,380 C425,390 420,395 415,400", 4)}
  ${N(340, 430, 6)}${N(250, 350, 6)}${N(430, 350, 6)}${N(315, 255)}${N(365, 255)}${N(265, 400)}${N(415, 400)}
  ${X("rica", 434, 445)}${X("basilar", 340, 480)}${X("mca-r", 490, 300)}
  <path d="M330,285 L350,305 M350,285 L330,305" stroke="var(--muted)" stroke-width="2.5"/>
  ${L(356, 300, "Optic chiasm")}
  ${L(350, 545, "Basilar a.")}${L(250, 520, "L. ICA")}${L(452, 520, "R. ICA")}
  ${L(120, 240, "L. MCA")}${L(548, 240, "R. MCA")}
  ${L(140, 280, "L. PCA")}${L(528, 280, "R. PCA")}
  ${L(300, 150, "ACAs")}${L(340, 244, "AComm", "middle")}
  ${L(180, 410, "PComm")}${L(470, 410, "PComm")}
  ${L(340, 30, "MCA is NOT part of the ring — occlusion = big stroke", "middle")}`);

S.networks = { scapular: S.netScapular, elbow: S.netElbow, knee: S.netKnee, wrist: S.netWrist, willis: S.netWillis };

/* ---------- Skull & meninges (coronal) ---------- */
S.skull = () => `<svg viewBox="0 0 680 520" xmlns="http://www.w3.org/2000/svg" id="skull-svg">
<style>
  .bone{fill:var(--bone);opacity:.9}
  .dura{fill:none;stroke:var(--pink);stroke-width:4}
  .arach{fill:none;stroke:var(--violet);stroke-width:1.5;opacity:.8}
  .brain{fill:var(--sv-fill2);stroke:var(--pink);stroke-width:1.5}
  .sulcus{fill:none;stroke:var(--sv-fill);stroke-width:3;opacity:.8}
  .bleed{transition:opacity .4s}
  .slbl{fill:var(--muted);font-size:11px}
</style>
<path d="M96,190 C136,82 258,40 340,40 C422,40 544,82 584,190 L570,196 C532,96 424,56 340,56 C256,56 148,96 110,196 Z" fill="var(--skin)" opacity=".5"/>
<path class="bone" d="M100,192 C140,86 260,46 340,46 C420,46 540,86 580,192 L566,198 C530,100 420,62 340,62 C260,62 150,100 114,198 Z"/>
<path class="dura" d="M114,198 C150,100 260,62 340,62 C420,62 530,100 566,198"/>
<path class="arach" d="M120,204 C156,108 262,70 340,70 C418,70 524,108 560,204"/>
<path class="brain" d="M128,210 C160,120 262,80 332,80 L332,410 C240,410 160,350 128,290 Z"/>
<path class="brain" d="M552,210 C520,120 418,80 348,80 L348,410 C440,410 520,350 552,290 Z"/>
<path class="sulcus" d="M180,160 C200,150 220,155 235,170 M250,110 C270,105 290,110 305,125 M160,250 C185,240 210,245 228,260 M420,125 C440,110 465,108 485,118 M470,170 C490,155 515,152 535,165 M450,260 C475,245 500,242 520,252"/>
<path class="dura" d="M340,62 L340,300"/>
<path d="M332,52 L348,52 L340,66 Z" fill="var(--vein)"/>
<g class="hit" data-bleed-src="subdural"><path d="M430,108 C400,88 370,70 345,60" fill="none" stroke="var(--vein)" stroke-width="3.5"/><circle cx="430" cy="108" r="10" fill="transparent"/></g>
<g class="hit" data-bleed-src="epidural"><path d="M520,130 C535,150 545,170 550,190" fill="none" stroke="var(--artery)" stroke-width="3.5"/><circle cx="535" cy="160" r="12" fill="transparent"/></g>
<g id="bleed-epidural" class="bleed" style="opacity:0"><path d="M470,112 C516,118 550,152 558,196 C516,190 480,158 470,112 Z" fill="var(--artery)" opacity=".8"/><text x="560" y="130" class="slbl" fill="var(--artery)">LENS (biconvex)</text></g>
<g id="bleed-subdural" class="bleed" style="opacity:0"><path d="M400,78 C480,92 542,148 562,222 C548,228 534,228 524,222 C504,158 452,108 400,94 Z" fill="var(--vein)" opacity=".7"/><text x="566" y="250" class="slbl" fill="var(--vein)">CRESCENT</text></g>
<g id="bleed-sah" class="bleed" style="opacity:0">
<path d="M180,160 C200,150 220,155 235,170 M250,110 C270,105 290,110 305,125 M420,125 C440,110 465,108 485,118 M470,170 C490,155 515,152 535,165" stroke="var(--artery)" stroke-width="6" fill="none" opacity=".7"/>
<path d="M300,400 C320,412 360,412 380,400 M280,420 C320,436 360,436 400,420" stroke="var(--artery)" stroke-width="6" fill="none" opacity=".7"/>
<text x="340" y="460" text-anchor="middle" class="slbl" fill="var(--artery)">blood in sulci + basal cisterns</text></g>
<text x="60" y="120" class="slbl">Scalp</text><path d="M92,116 L104,110" stroke="var(--sv-line)" stroke-width="1"/>
<text x="40" y="160" class="slbl">Skull</text><path d="M70,156 L108,150" stroke="var(--sv-line)" stroke-width="1"/>
<text x="40" y="200" class="slbl">Dura</text><path d="M68,196 L116,196" stroke="var(--sv-line)" stroke-width="1"/>
<text x="40" y="230" class="slbl">Arachnoid</text><path d="M96,226 L122,210" stroke="var(--sv-line)" stroke-width="1"/>
<text x="40" y="260" class="slbl">Pia / brain</text><path d="M96,256 L130,250" stroke="var(--sv-line)" stroke-width="1"/>
<text x="560" y="100" class="slbl">Pterion region</text>
<text x="352" y="50" class="slbl">Superior sagittal sinus</text>
<text x="436" y="100" class="slbl" fill="var(--vein)">Bridging vein</text>
<text x="540" y="120" class="slbl" fill="var(--artery)">Middle meningeal a.</text>
<text x="340" y="500" text-anchor="middle" class="slbl">Coronal section · pick a haemorrhage type below to see its shape & source</text>
</svg>`;

/* ---------- Body surface map ---------- */
S.bodyMap = () => `<svg viewBox="0 0 300 640" xmlns="http://www.w3.org/2000/svg" id="body-svg">
<style>
  .sil{fill:var(--sv-fill);stroke:var(--sv-line);stroke-width:2}
  .pt{cursor:pointer}
  .pt circle.core{fill:var(--accent);stroke:var(--sv-fill);stroke-width:2;transition:fill .2s}
  .pt circle.ring{fill:none;stroke:var(--accent);stroke-width:1.5;opacity:.5}
  .pt:hover circle.core{fill:var(--nerve)}
  .pt.active circle.core{fill:var(--artery)}
  .pt.active circle.ring{stroke:var(--artery);opacity:.9}
  .btxt{fill:var(--faint);font-size:9px}
</style>
<circle cx="150" cy="42" r="24" class="sil"/>
<path class="sil" d="M138,64 L162,64 L164,90 L136,90 Z"/>
<path class="sil" d="M110,90 C100,120 104,180 110,240 L112,300 L188,300 L190,240 C196,180 200,120 190,90 Z"/>
<path class="sil" d="M110,94 C90,100 80,120 76,150 L66,230 L60,252 L74,258 L84,236 L92,170 L100,130 Z"/>
<path class="sil" d="M190,94 C210,100 220,120 224,150 L234,230 L240,252 L226,258 L216,236 L208,170 L200,130 Z"/>
<path class="sil" d="M112,300 L188,300 L184,344 L116,344 Z"/>
<path class="sil" d="M118,344 L114,470 L118,560 L112,600 L134,604 L138,560 L140,470 L144,344 Z"/>
<path class="sil" d="M182,344 L186,470 L182,560 L188,600 L166,604 L162,560 L160,470 L156,344 Z"/>
<text x="150" y="628" text-anchor="middle" class="btxt">Anterior view · patient's RIGHT = your left</text>
<g id="body-points"></g>
</svg>`;

g.SVG = Object.assign(g.SVG || {}, S);
})(typeof window !== "undefined" ? window : globalThis);
