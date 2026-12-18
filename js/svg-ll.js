/* AnatomyLab · svg-ll.js — lower-limb diagrams: lumbosacral plexus, sensory map, space scenes,
   flow networks and lesion deformities. Reuses the class names of the upper-limb diagrams
   (.seg/.edge/.pnode, .zone/.zone-lbl, .struct.hit, .vessel-g/.xmark) so app.js drives them unchanged. */
(function (g) {
"use strict";
const S = {};
const prev = g.SVG || {};

/* ---------- Lumbosacral plexus (clickable segments, same ids pattern as the brachial plexus) ---------- */
S.llPlexus = function () {
  const seg = (id, paths, extra = "") =>
    `<g class="seg hit" data-seg="${id}">${paths.map(d => `<path d="${d}" class="edge" />`).join("")}${paths.map(d => `<path d="${d}" class="edge-hit" />`).join("")}${extra}</g>`;
  const node = (id, x, y, w, h, label, sub) =>
    `<g class="seg hit" data-seg="${id}"><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="9" class="pnode"/><text x="${x + w / 2}" y="${y + (sub ? -1 : 4)}" text-anchor="middle" class="ptxt">${label}</text>${sub ? `<text x="${x + w / 2}" y="${y + 12}" text-anchor="middle" class="psub">${sub}</text>` : ""}</g>`;
  const div = (id, x, y, ant) =>
    `<g class="seg hit" data-seg="${id}"><circle cx="${x}" cy="${y}" r="9" class="pdiv ${ant ? "ant" : "post"}"/><circle cx="${x}" cy="${y}" r="22" class="edge-hit"/><text x="${x}" y="${y - 14}" text-anchor="middle" class="lbl-xs">${ant ? "ant" : "post"}</text></g>`;

  let out = `<svg viewBox="0 0 940 560" xmlns="http://www.w3.org/2000/svg" id="plexus-svg">
  <style>
    .edge{fill:none;stroke:var(--nerve);stroke-width:6;stroke-linecap:round;opacity:.9}
    .edge-hit{fill:none;stroke:transparent;stroke-width:30;stroke-linecap:round}
    .pnode{fill:var(--sv-fill);stroke:var(--nerve);stroke-width:1.6}
    .ptxt{fill:var(--nerve);font-size:13px;font-weight:700}
    .psub{fill:var(--muted);font-size:8.5px}
    .pdiv.ant{fill:var(--nerve)}.pdiv.post{fill:var(--nerve-d)}
    .colhead{fill:var(--faint);font-size:11px;font-weight:700;letter-spacing:2px}
    .grp{fill:none;stroke:var(--sv-fill2);stroke-width:1.5;stroke-dasharray:5 4}
    .seg.lesion-site .edge{stroke:var(--artery)}
    .seg.lesion-site .pnode{stroke:var(--artery);stroke-width:2.5}
    .seg.affected .edge{stroke:var(--artery)}
  </style>
  <text x="70" y="30" text-anchor="middle" class="colhead">ROOTS</text>
  <text x="300" y="30" text-anchor="middle" class="colhead">DIVISIONS</text>
  <text x="610" y="30" text-anchor="middle" class="colhead">SCIATIC</text>
  <text x="868" y="30" text-anchor="middle" class="colhead">BRANCHES</text>
  <rect x="16" y="54" width="314" height="168" rx="14" class="grp"/><text x="324" y="70" text-anchor="end" class="lbl-xs">Lumbar plexus · within psoas</text>
  <rect x="16" y="236" width="464" height="232" rx="14" class="grp"/><text x="474" y="462" text-anchor="end" class="lbl-xs">Sacral plexus · on piriformis</text>`;

  /* edges */
  out += seg("root-l2", ["M104,90 C190,90 220,112 291,112", "M104,90 C190,90 220,170 291,170"]);
  out += seg("root-l3", ["M104,140 C190,140 220,116 291,116", "M104,140 C190,140 220,174 291,174"]);
  out += seg("root-l4", ["M104,196 C190,196 220,122 291,122", "M104,196 C190,196 220,180 291,180", "M104,200 C150,200 160,290 200,290"]);
  out += seg("root-l5", ["M104,262 C150,262 160,294 200,294"]);
  out += seg("root-s1", ["M104,320 C260,320 330,304 441,304", "M104,320 C260,320 330,396 441,396"]);
  out += seg("root-s2", ["M104,380 C260,380 330,310 441,310", "M104,380 C260,380 330,402 441,402"]);
  out += seg("root-s3", ["M104,440 C260,440 330,408 441,408"]);
  out += seg("trunk-ls", ["M284,286 C360,286 380,298 441,298", "M284,296 C360,296 380,390 441,390"]);
  out += seg("div-l-post", ["M309,112 C560,112 640,90 806,90"]);
  out += seg("div-l-ant", ["M309,174 C560,174 640,160 806,160"]);
  out += seg("div-s-post", ["M459,298 C620,298 690,230 806,230", "M459,302 C620,302 690,290 806,290", "M459,306 C520,306 540,404 560,404"]);
  out += seg("div-s-ant", ["M459,400 C510,400 530,416 560,416"]);
  out += seg("cord-sciatic", ["M660,404 C690,404 690,372 702,372", "M660,416 C720,416 760,470 806,470"]);
  out += seg("br-deep-fib", ["M792,366 C808,366 812,346 832,346"]);
  out += seg("br-sup-fib", ["M792,378 C808,378 812,400 832,400"]);

  /* nodes */
  out += node("root-l2", 36, 90, 68, 30, "L2");
  out += node("root-l3", 36, 140, 68, 30, "L3");
  out += node("root-l4", 36, 198, 68, 30, "L4");
  out += node("root-l5", 36, 262, 68, 30, "L5");
  out += node("root-s1", 36, 320, 68, 30, "S1");
  out += node("root-s2", 36, 380, 68, 30, "S2");
  out += node("root-s3", 36, 440, 68, 30, "S3");
  out += node("trunk-ls", 200, 291, 84, 38, "LS trunk", "L4–L5");
  out += div("div-l-post", 300, 116, false); out += div("div-l-ant", 300, 176, true);
  out += div("div-s-post", 450, 302, false); out += div("div-s-ant", 450, 402, true);
  out += node("cord-sciatic", 560, 410, 100, 38, "Sciatic", "L4–S3");
  out += node("br-femoral", 806, 90, 124, 30, "Femoral");
  out += node("br-obturator", 806, 160, 124, 30, "Obturator");
  out += node("br-sup-gluteal", 806, 230, 124, 30, "Sup. gluteal");
  out += node("br-inf-gluteal", 806, 290, 124, 30, "Inf. gluteal");
  out += node("br-cf", 702, 372, 90, 34, "Common", "fibular");
  out += node("br-deep-fib", 832, 346, 100, 28, "Deep fib.");
  out += node("br-sup-fib", 832, 400, 100, 28, "Superf. fib.");
  out += node("br-tibial", 806, 470, 124, 30, "Tibial");
  out += `<text x="470" y="530" text-anchor="middle" class="lbl-s">Posterior divisions → femoral, gluteals, common fibular · anterior divisions → obturator, tibial</text>`;
  out += `<text x="470" y="548" text-anchor="middle" class="lbl-s">Click any root, division or branch — or pick a classic lesion. Schematic (L1, S4 and minor branches omitted).</text>`;
  out += `</svg>`;
  return out;
};

/* ---------- Lower-limb sensory map: anterior, posterior and sole ---------- */
S.llSensory = function () {
  const ant = "M58,44 C80,36 140,36 162,44 C164,90 156,150 146,210 C142,236 140,252 138,270 C136,330 130,400 126,470 C140,490 146,520 140,548 L66,548 C60,520 66,490 82,470 C80,400 74,330 72,270 C70,252 68,236 64,210 C56,150 54,90 58,40 Z";
  const post = "M258,44 C280,36 340,36 362,44 C364,90 356,150 346,210 C342,236 340,252 338,270 C336,330 330,400 326,470 C330,500 328,526 318,548 L286,548 C276,526 274,500 278,470 C276,400 270,330 268,270 C266,252 264,236 262,210 C254,150 252,90 258,40 Z";
  const sole = "M440,300 C470,286 510,290 520,320 C528,360 520,420 512,470 C508,510 496,540 470,542 C446,542 434,516 432,480 C428,420 426,360 440,300 Z";
  const zone = (id, d, clip, lbl, lx, ly) => `<path d="${d}" class="zone" data-zone="${id}" clip-path="url(#${clip})"/>` + (lx > 0 ? `<text x="${lx}" y="${ly}" class="zone-lbl" data-lbl="${id}" text-anchor="middle">${lbl}</text>` : "");
  const A = (id, d, l, x, y) => zone(id, d, "clipLegA", l, x, y);
  const P = (id, d, l, x, y) => zone(id, d, "clipLegP", l, x, y);
  const F = (id, d, l, x, y) => zone(id, d, "clipSole", l, x, y);
  const r = (x, y, w, h) => `M${x},${y} h${w} v${h} h${-w} Z`;
  /* anterior view: lateral on the left, medial on the right */
  const antZones =
    A("ll-l1", r(40, 20, 140, 50), "L1", 110, 52) +
    A("ll-l2", r(40, 70, 140, 90), "L2", 110, 120) +
    A("ll-l3", r(40, 160, 140, 110), "L3", 110, 222) +
    A("ll-l4", r(105, 270, 75, 210) + r(118, 470, 62, 80), "L4", 128, 380) +
    A("ll-l5", r(40, 270, 65, 210) + r(66, 470, 52, 80), "L5", 88, 380) +
    A("ll-s1", r(40, 470, 26, 80), "S1", 72, 530) +
    A("n-lfcn", r(40, 60, 42, 170), "LFCN", 70, 150) +
    A("n-ant-thigh", r(82, 70, 52, 180), "femoral", 108, 170) +
    A("n-obt", r(134, 90, 46, 130), "obturator", 150, 112) +
    A("n-saphenous", r(112, 262, 68, 290), "saphenous", 132, 420) +
    A("n-sup-fib", r(40, 380, 72, 170), "sup. fibular", 88, 460) +
    A("n-deep-fib", "M104,524 l10,-12 l10,12 l-10,14 Z", "1st web", 114, 520) +
    A("n-sural", r(40, 470, 30, 80), "sural", 0, 0);
  /* posterior view: lateral on the right */
  const postZones =
    P("ll-s2", r(286, 50, 48, 380), "S2", 310, 150) +
    P("ll-s1", r(310, 300, 60, 250), "S1", 340, 470) +
    P("ll-l5", r(240, 300, 46, 160), "L5", 0, 0) +
    P("n-pcnt", r(262, 56, 96, 230), "post. thigh", 310, 120) +
    P("n-sural", r(312, 330, 60, 220), "sural", 340, 420) +
    P("n-calc", "M286,524 a18,14 0 1,0 36,0 a18,14 0 1,0 -36,0", "heel", 304, 512);
  /* sole: medial (big toe side) on the left */
  const soleZones =
    F("n-plantar-med", r(420, 280, 68, 220), "med. plantar", 456, 400) +
    F("n-plantar-lat", r(488, 280, 50, 220), "lat. plantar", 506, 340) +
    F("n-calc", r(420, 500, 120, 50), "", 0, 0) +
    F("ll-s1", r(500, 280, 40, 270), "", 0, 0) +
    F("n-sural", r(512, 300, 30, 240), "", 0, 0);
  return `<svg viewBox="0 0 560 590" xmlns="http://www.w3.org/2000/svg" id="ll-sensory-svg">
  <style>
    .sil{fill:var(--sv-fill);stroke:var(--sv-line);stroke-width:2}
    .zone{fill:var(--sv-tint2);stroke:var(--sv-tint);stroke-width:1;stroke-dasharray:3 3;transition:fill .3s}
    .zone-lbl{fill:var(--red);font-size:9.5px;font-weight:700;opacity:0;transition:opacity .3s;pointer-events:none}
    .zone-lbl.show{opacity:1}
    .orient{fill:var(--faint);font-size:10px;letter-spacing:1px}
  </style>
  <defs><clipPath id="clipLegA"><path d="${ant}"/></clipPath><clipPath id="clipLegP"><path d="${post}"/></clipPath><clipPath id="clipSole"><path d="${sole}"/></clipPath></defs>
  <text x="110" y="14" text-anchor="middle" class="orient">ANTERIOR</text>
  <text x="310" y="14" text-anchor="middle" class="orient">POSTERIOR</text>
  <text x="476" y="276" text-anchor="middle" class="orient">SOLE</text>
  <path d="${ant}" class="sil"/>${antZones}
  <path d="${post}" class="sil"/>${postZones}
  <path d="${sole}" class="sil"/>${soleZones}
  <text x="110" y="30" text-anchor="middle" class="orient">lat ◂ ▸ med</text>
  <text x="310" y="30" text-anchor="middle" class="orient">med ◂ ▸ lat</text>
  <text x="424" y="560" class="orient" text-anchor="middle">med</text><text x="530" y="560" class="orient" text-anchor="middle">lat</text>
  <text x="280" y="580" text-anchor="middle" class="lbl-s">Right lower limb · knee ≈ y270 · ankle ≈ y470 · dermatomes + cutaneous nerve fields</text>
  </svg>`;
};

/* ---------- Space scenes ---------- */
const st = (id, inner, part) => `<g class="struct hit" data-struct="${id}"${part ? ` data-part="${part}"` : ""}>${inner}</g>`;
const lbl = (x, y, t, cls = "lbl-s", anchor = "start") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${t}</text>`;
const sceneStyle = `<style>
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.5;opacity:.9}
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:1.5}
    .lig{fill:none;stroke:var(--text2);stroke-width:5;stroke-linecap:round}
    .art{fill:none;stroke:var(--artery);stroke-width:8;stroke-linecap:round}
    .art-s{fill:none;stroke:var(--artery);stroke-width:4;stroke-linecap:round}
    .vein{fill:none;stroke:var(--vein);stroke-width:9;stroke-linecap:round;opacity:.9}
    .vein-s{fill:none;stroke:var(--vein);stroke-width:4;stroke-linecap:round;opacity:.9}
    .nerve{fill:none;stroke:var(--nerve);stroke-width:6;stroke-linecap:round}
    .nerve-s{fill:none;stroke:var(--nerve);stroke-width:3.5;stroke-linecap:round}
    .tend{fill:none;stroke:var(--muscle);stroke-width:6;stroke-linecap:round}
    .space{fill:rgba(var(--accent-rgb),.1);stroke:var(--accent);stroke-width:1.5;stroke-dasharray:6 4}
    .node{fill:var(--lymph);stroke:var(--lymph-d);stroke-width:1.2}
  </style>`;
const scene = (id, vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" id="${id}">${sceneStyle}${inner}</svg>`;

S.femoralTriangleScene = () => scene("ft-svg", "0 0 660 540",
  st("floor", `<path class="musc" d="M250,110 L420,110 L360,380 Z" opacity=".45"/>${lbl(330, 300, "floor: iliopsoas · pectineus · adductor longus", "lbl-xs", "middle")}`, "floor") +
  st("inguinal-lig", `<path class="lig" d="M150,90 C300,110 400,110 520,96"/>${lbl(170, 78, "Inguinal ligament (base)")}`, "base") +
  st("sartorius", `<path class="musc" d="M140,100 L170,96 C230,200 300,330 380,440 L350,456 C270,350 200,230 140,100 Z"/>${lbl(120, 260, "Sartorius (lateral)")}`, "lateral") +
  st("add-longus", `<path class="musc" d="M500,104 L530,112 C470,220 420,330 372,430 L350,420 C400,320 450,210 500,104 Z"/>${lbl(470, 260, "Adductor longus (medial)")}`, "medial") +
  `<path class="space" d="M172,104 L506,108 L364,428 Z"/>` +
  st("femoral-n", `<path class="nerve" d="M250,60 L254,190 M254,150 L232,220 M254,150 L276,226 M254,150 L254,236"/>${lbl(180, 50, "Femoral n. (outside sheath)")}`, "nerve") +
  st("femoral-a", `<path class="art" d="M300,60 C304,170 318,280 352,420"/><path class="art-s" d="M306,200 C290,250 282,300 280,350"/>${lbl(316, 50, "Femoral a.")}${lbl(214, 360, "profunda femoris")}`, "artery") +
  st("femoral-v", `<path class="vein" d="M338,60 C340,170 350,280 370,420"/><path class="vein-s" d="M346,170 C380,176 410,190 440,240"/>${lbl(360, 70, "Femoral v.")}${lbl(420, 260, "great saphenous v.")}`, "vein") +
  st("femoral-canal", `<path d="M366,62 L396,62 L392,130 L370,130 Z" fill="rgba(127,154,74,.18)" stroke="var(--lymph)" stroke-width="1.5"/><circle cx="381" cy="96" r="6" class="node"/>${lbl(402, 100, "Femoral canal + Cloquet node")}`, "canal") +
  `<path d="M286,58 L404,58 L400,140 L290,140 Z" fill="none" stroke="var(--fascia)" stroke-width="1.5" stroke-dasharray="4 3"/>${lbl(404, 150, "femoral sheath", "lbl-xs")}` +
  lbl(330, 520, "Lateral → medial: Nerve · Artery · Vein · Empty space · Lymphatics (NAVEL)", "lbl-s", "middle"));

S.adductorCanalScene = () => scene("ac-svg", "0 0 660 540",
  st("vastus-medialis", `<path class="musc" d="M120,40 L230,60 C240,200 250,330 270,460 L170,470 C150,330 130,190 120,40 Z"/>${lbl(60, 260, "Vastus medialis")}${lbl(60, 274, "(anterolateral wall)", "lbl-xs")}`, "lateral") +
  st("adductors", `<path class="musc" d="M420,40 L540,56 C520,200 490,330 440,470 L360,460 C400,330 420,200 420,40 Z"/>${lbl(500, 260, "Add. longus / magnus")}${lbl(500, 274, "(posterior wall)", "lbl-xs")}`, "posterior") +
  `<path class="space" d="M232,60 L420,48 C420,200 400,330 362,458 L272,460 C252,330 240,200 232,60 Z"/>` +
  st("femoral-a", `<path class="art" d="M300,30 C304,180 312,330 330,470"/>${lbl(220, 24, "Femoral a.")}`, "artery") +
  st("femoral-v", `<path class="vein" d="M330,30 C334,180 344,330 360,470"/>${lbl(346, 24, "Femoral v.")}`, "vein") +
  st("saphenous-n", `<path class="nerve-s" d="M282,30 C284,180 290,300 280,420 C276,450 266,480 250,510"/>${lbl(150, 500, "Saphenous n. (leaves canal, no hiatus)")}`, "nerve") +
  st("n-vm", `<path class="nerve-s" d="M270,40 C260,100 246,140 232,180"/>${lbl(130, 150, "N. to vastus medialis")}`, "nerve") +
  st("sartorius", `<path class="musc" d="M226,48 L426,40 L424,80 L230,92 Z" opacity=".35"/>${lbl(436, 74, "Sartorius roof (reflected)", "lbl-xs")}`, "roof") +
  st("hiatus", `<ellipse cx="346" cy="470" rx="34" ry="12" fill="none" stroke="var(--accent)" stroke-width="2.5"/>${lbl(390, 494, "Adductor hiatus → popliteal fossa")}`, "exit") +
  lbl(330, 530, "Apex of femoral triangle → adductor hiatus · roof = sartorius (+ vasto-adductor membrane)", "lbl-s", "middle"));

S.gluteal = (focus) => scene("gl-svg", "0 0 660 540",
  st("hip-bone", `<path class="bone" d="M160,40 C260,20 380,30 440,80 L420,170 C400,200 380,230 360,250 L330,250 C300,300 300,350 330,400 L390,420 L380,470 L270,470 C230,400 200,300 160,40 Z" opacity=".75"/>${lbl(200, 70, "Hip bone")}`, "bone") +
  st("ssl", `<path class="lig" d="M470,180 L330,250"/>${lbl(470, 172, "Sacrospinous lig.")}`, "lig") +
  st("stl", `<path class="lig" d="M500,190 C440,300 400,380 390,430"/>${lbl(506, 300, "Sacrotuberous lig.")}`, "lig") +
  `<path class="space" d="M330,250 C300,220 290,130 300,90 L440,90 L470,180 Z" ${focus === "gsf" ? 'stroke-width="3"' : 'opacity=".45"'}/>${lbl(380, 110, "GREATER sciatic foramen", "lbl-xs", "middle")}` +
  `<path class="space" d="M330,260 C310,300 310,350 336,396 L392,420 C410,350 440,290 470,196 Z" ${focus === "lsf" ? 'stroke-width="3"' : 'opacity=".45"'}/>${lbl(390, 340, "LESSER sciatic foramen", "lbl-xs", "middle")}` +
  st("piriformis", `<path class="musc" d="M520,120 C450,140 380,160 300,180 L180,200 L184,222 C300,206 400,190 520,160 Z"/>${lbl(530, 140, "Piriformis")}`, "key") +
  st("sup-gluteal", `<path class="nerve-s" d="M330,170 C300,150 260,130 220,110"/><path class="art-s" d="M340,164 C310,140 270,118 230,96"/>${lbl(120, 100, "Sup. gluteal n. + vessels")}${lbl(120, 114, "(ABOVE piriformis)", "lbl-xs")}`, "nerve") +
  st("sciatic", `<path class="nerve" d="M360,200 C330,260 300,330 280,470"/>${lbl(180, 330, "Sciatic n.")}`, "nerve") +
  st("inf-gluteal", `<path class="nerve-s" d="M340,210 C300,240 260,256 220,270"/><path class="art-s" d="M348,214 C310,246 270,266 230,284"/>${lbl(100, 290, "Inf. gluteal n. + vessels")}`, "nerve") +
  st("pudendal", `<path class="nerve-s" d="M400,212 C380,240 350,250 340,262 C340,290 352,320 372,350"/><path class="art-s" d="M410,214 C392,244 362,256 350,266 C352,296 364,326 384,352"/>${lbl(430, 380, "Pudendal n. + int. pudendal a.")}${lbl(430, 394, "out via GSF, back in via LSF", "lbl-xs")}`, "nerve") +
  st("obt-int", `<path class="tend" d="M340,380 C400,370 460,360 560,350"/>${lbl(470, 340, "Obturator internus tendon")}`, "musc") +
  lbl(330, 520, "Piriformis is the key: superior gluteal above it; sciatic, inferior gluteal & pudendal below", "lbl-s", "middle"));
S.gsfScene = () => S.gluteal("gsf");
S.lsfScene = () => S.gluteal("lsf");

S.tarsalTunnelScene = () => scene("tt-svg", "0 0 660 540",
  st("tibia", `<path class="bone" d="M230,20 L330,20 L336,250 C340,280 320,300 290,300 C260,300 236,280 232,250 Z"/>${lbl(250, 60, "Tibia")}${lbl(214, 290, "Medial malleolus", "lbl-xs", "end")}`, "bone") +
  st("calcaneus", `<path class="bone" d="M300,400 C380,380 470,390 520,420 C540,450 520,490 470,500 L320,500 C290,480 284,430 300,400 Z"/>${lbl(480, 520, "Calcaneus")}`, "bone") +
  st("retinaculum", `<path d="M300,270 C380,290 450,330 510,400" fill="none" stroke="var(--text2)" stroke-width="7" stroke-linecap="round" opacity=".7"/>${lbl(430, 300, "Flexor retinaculum (roof)")}`, "roof") +
  st("tp", `<path class="tend" d="M330,200 C350,280 360,350 370,440"/>${lbl(160, 380, "Tom — tibialis posterior")}`, "tendon") +
  st("fdl", `<path class="tend" d="M350,190 C372,270 384,350 396,440"/>${lbl(160, 400, "Dick — FDL")}`, "tendon") +
  st("pt-a", `<path class="art" d="M376,180 C396,260 410,340 424,440"/>${lbl(160, 420, "And — posterior tibial A.")}`, "artery") +
  st("pt-v", `<path class="vein-s" d="M386,180 C406,260 420,340 434,440"/>${lbl(160, 436, "Very — venae comitantes")}`, "vein") +
  st("tibial-n", `<path class="nerve" d="M400,170 C420,250 436,330 452,420 M452,420 C440,450 420,470 400,486 M452,420 C470,450 490,470 510,480"/>${lbl(160, 452, "Nervous — tibial N.")}${lbl(500, 470, "med. / lat. plantar", "lbl-xs")}`, "nerve") +
  st("fhl", `<path class="tend" d="M424,170 C446,250 460,330 474,420"/>${lbl(160, 468, "Harry — FHL (most lateral/posterior)")}`, "tendon") +
  st("achilles", `<path class="tend" d="M560,40 C560,200 552,320 540,410" stroke-width="12"/>${lbl(570, 200, "Achilles")}`, "tendon") +
  lbl(330, 532, "Medial ankle, anterior → posterior: Tom, Dick, And Very Nervous Harry", "lbl-s", "middle"));

/* ---------- Flow networks (same vessel classes as svg-vasc.js) ---------- */
const E = (id, d, w) => `<g class="vessel-g" data-edge="${id}"><path d="${d}" class="vessel flow" stroke-width="${w || 6}"/><path d="${d}" class="vessel-hit"/></g>`;
const X = (id, x, y) => `<g class="xmark" data-xfor="${id}" style="display:none"><path d="M${x - 9},${y - 9} L${x + 9},${y + 9} M${x + 9},${y - 9} L${x - 9},${y + 9}" stroke="var(--artery)" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="var(--artery)" stroke-width="2" stroke-dasharray="3 3"/></g>`;
const N = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 5}" fill="var(--artery)" stroke="var(--sv-fill)" stroke-width="2"/>`;
const L = (x, y, t, a) => `<text x="${x}" y="${y}" class="vlbl" text-anchor="${a || "start"}">${t}</text>`;
const base = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="net-svg">
<style>
.vessel{fill:none;stroke:var(--artery);stroke-linecap:round;stroke-linejoin:round}
.vessel-hit{fill:none;stroke:transparent;stroke-width:18}
.vlbl{fill:var(--muted);font-size:11px}
.ghostb{fill:var(--bone);opacity:.14}
.net-svg .occluded{stroke:var(--sv-line)!important;stroke-dasharray:3 5!important;animation:none!important;opacity:.85}
.net-svg .collat{stroke:var(--green)!important;filter:drop-shadow(0 0 4px var(--green))}
</style>${inner}</svg>`;

S.netCruciate = () => base("0 0 680 540", `
  <path class="ghostb" d="M300,150 C340,120 400,130 420,170 L400,520 L330,520 L320,240 C300,220 290,180 300,150 Z"/>${L(410, 500, "Femur (posterior)")}
  ${E("inf-gluteal", "M300,40 C300,100 320,160 340,230", 5)}
  ${E("med-circ", "M140,120 C200,170 260,210 340,232", 5)}
  ${E("lat-circ-trans", "M560,140 C500,180 420,215 352,232", 5)}
  ${E("perf1", "M200,420 C260,360 310,290 346,240", 5)}
  ${E("profunda", "M120,60 C130,200 160,320 200,420 L220,520", 8)}
  ${N(346, 234, 7)}
  ${X("profunda", 150, 260)}
  ${L(310, 30, "Inferior gluteal a. (internal iliac)")}${L(40, 110, "Medial circumflex femoral a.")}
  ${L(470, 120, "Lateral circumflex femoral a. (transverse br.)")}${L(230, 400, "1st perforating a.")}
  ${L(60, 50, "Profunda femoris a.")}${L(360, 260, "cruciate junction (below greater trochanter)")}
  ${L(340, 532, "Internal iliac ↔ femoral bridge — bypasses a blocked external iliac / proximal femoral a.", "middle")}`);

S.netTrochanteric = () => base("0 0 680 540", `
  <path class="ghostb" d="M250,240 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0"/>${L(320, 250, "Femoral head", "middle")}
  <path class="ghostb" d="M360,260 L470,330 L460,520 L380,520 L380,360 Z"/>
  ${E("sup-gluteal", "M380,30 C400,90 430,140 452,200", 5)}
  ${E("inf-gluteal-t", "M300,40 C320,100 380,160 440,210", 4)}
  ${E("mcfa", "M120,380 C180,320 260,250 330,180 C370,150 410,170 448,206", 6)}
  ${E("lcfa", "M600,400 C560,330 510,260 456,214", 6)}
  ${E("retinacular", "M448,206 C420,190 380,190 350,200 C330,206 316,214 300,226", 4)}
  ${E("lig-teres", "M240,300 C260,280 280,262 300,250", 3)}
  ${N(452, 208, 7)}
  ${X("mcfa", 230, 280)}
  ${L(392, 24, "Sup. gluteal a.")}${L(170, 30, "Inf. gluteal a.")}
  ${L(30, 400, "Medial circumflex femoral a. (main head supply)")}${L(520, 420, "Lateral circumflex femoral a.")}
  ${L(470, 190, "trochanteric anastomosis")}${L(200, 186, "retinacular aa. along the neck")}
  ${L(130, 316, "a. of lig. teres (obturator) — minor in adults")}
  ${L(340, 532, "Supplies the femoral head — a displaced intracapsular neck fracture tears the retinacular aa. → AVN", "middle")}`);

S.netPlantar = () => base("0 0 680 540", `
  <path class="ghostb" d="M240,500 C200,400 200,240 260,120 C290,60 400,50 430,110 C470,200 470,380 440,500 Z"/>${L(250, 520, "Right sole (plantar view, medial = left)")}
  ${E("post-tibial", "M300,540 C300,500 310,470 320,450", 8)}
  ${E("med-plantar", "M320,450 C290,380 270,300 262,200", 4)}
  ${E("lat-plantar", "M320,450 C380,400 420,330 430,250", 6)}
  ${E("deep-arch", "M430,250 C400,230 340,220 290,226", 6)}
  ${E("dorsalis-pedis", "M190,60 C220,120 260,180 290,226", 6)}
  ${E("metatarsals", "M300,224 L300,120 M340,222 L340,110 M380,228 L380,118 M415,240 L420,140", 3)}
  ${N(320, 450, 6)}${N(290, 226, 7)}
  ${X("post-tibial", 304, 500)}
  ${L(310, 530, "Posterior tibial a.")}${L(150, 330, "Medial plantar a.")}${L(436, 360, "Lateral plantar a.")}
  ${L(440, 230, "Deep plantar arch")}${L(40, 50, "Dorsalis pedis (deep plantar br., 1st space)")}
  ${L(300, 100, "plantar metatarsal aa.")}
  ${L(340, 20, "Dorsalis pedis ↔ lateral plantar: the foot's version of the palmar deep arch", "middle")}`);

/* ---------- Lower-limb deformities (extend S.deformity) ---------- */
const wrap = (inner) => `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" class="deform-svg">
  <style>.ln{fill:none;stroke:var(--text2);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .ln2{fill:none;stroke:var(--faint);stroke-width:2;stroke-linecap:round}
  .dash{fill:none;stroke:var(--faint);stroke-width:2;stroke-dasharray:5 4}
  .acc{fill:none;stroke:var(--artery);stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round}
  .acc2{fill:none;stroke:var(--artery);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
  .dlbl{fill:var(--muted);font-size:9.5px}.dlblr{fill:var(--artery);font-size:9.5px;font-weight:700}</style>${inner}</svg>`;
const LL_DEF = {
  "trendelenburg": wrap(`
    <path d="M76,60 L196,60" class="dash"/>
    <path d="M70,52 L200,78" class="acc"/>
    <circle cx="136" cy="34" r="12" class="ln2"/><path d="M136,46 L136,66" class="ln2"/>
    <path d="M90,62 L96,190 M186,74 L182,150 L196,160" class="ln"/>
    <text x="40" y="44" class="dlbl">stance leg (lesion side)</text>
    <text x="206" y="72" class="dlblr">pelvis DROPS</text><text x="206" y="84" class="dlblr">on swing side</text>
    <text x="16" y="206" class="dlbl">Sup. gluteal n. · gluteus medius/minimus out · stand on WEAK leg</text>`),
  "knee-buckle": wrap(`
    <path d="M140,20 L150,110" class="ln"/><path d="M150,110 L128,196" class="acc"/>
    <circle cx="150" cy="110" r="5" fill="var(--artery)"/>
    <path d="M150,110 L156,196" class="dash"/>
    <text x="170" y="104" class="dlblr">knee gives way</text><text x="170" y="116" class="dlbl">(quadriceps out)</text>
    <text x="170" y="140" class="dlbl">patient pushes thigh</text><text x="170" y="152" class="dlbl">back with the hand</text>
    <text x="16" y="206" class="dlbl">Femoral n. · weak knee extension · absent knee jerk</text>`),
  "wide-gait": wrap(`
    <path d="M160,30 L120,190 M160,30 L220,186" class="acc"/>
    <path d="M160,30 L140,190 M160,30 L180,190" class="dash"/>
    <text x="230" y="120" class="dlblr">leg swings out</text><text x="230" y="132" class="dlbl">(adductors weak)</text>
    <text x="16" y="206" class="dlbl">Obturator n. · weak adduction · numb medial thigh</text>`),
  "glut-max": wrap(`
    <circle cx="140" cy="30" r="12" class="ln2"/>
    <path d="M140,42 C150,70 156,90 150,110" class="acc"/>
    <path d="M150,110 L140,196 M150,110 L170,196" class="ln"/>
    <path d="M140,42 L140,110" class="dash"/>
    <text x="176" y="60" class="dlblr">trunk lurches BACK</text><text x="176" y="72" class="dlbl">at heel strike</text>
    <text x="176" y="100" class="dlbl">hard to climb stairs /</text><text x="176" y="112" class="dlbl">rise from a chair</text>
    <text x="16" y="206" class="dlbl">Inf. gluteal n. · gluteus maximus out · flat walking OK</text>`),
  "flail-foot": wrap(`
    <path d="M118,14 L114,118 M146,14 L144,118" class="ln"/>
    <path d="M114,118 C112,132 118,140 128,146 L176,168" class="acc"/>
    <path d="M144,118 C146,130 150,136 160,140" class="acc2"/>
    <text x="190" y="120" class="dlblr">foot hangs — no</text><text x="190" y="132" class="dlblr">dorsi- or plantarflexion</text>
    <text x="190" y="154" class="dlbl">knee still extends</text><text x="190" y="166" class="dlbl">(femoral n. intact)</text>
    <text x="16" y="206" class="dlbl">Sciatic n. · everything below the knee (+ hamstrings)</text>`),
  "inverted-foot": wrap(`
    <path d="M120,14 L118,120 M150,14 L150,120" class="ln"/>
    <path d="M118,120 L150,120 L170,150 L100,150 Z" class="ln2"/>
    <path d="M100,150 L170,150" class="dash"/>
    <path d="M104,146 L172,166" class="acc"/>
    <text x="186" y="160" class="dlblr">sole turns in</text><text x="186" y="172" class="dlbl">(eversion lost)</text>
    <text x="186" y="120" class="dlbl">dorsiflexion OK</text>
    <text x="16" y="206" class="dlbl">Superficial fibular n. · evertors out · numb dorsum</text>`),
  "sole-numb": wrap(`
    <path d="M110,190 C90,140 92,80 120,40 C140,14 190,14 200,40 C214,90 210,150 196,190 Z" class="ln2"/>
    <path d="M114,180 C100,140 100,90 120,56 L190,56 C200,100 198,150 188,180 Z" fill="var(--artery)" opacity=".3"/>
    <path d="M128,40 l0,-14 M150,34 l0,-14 M170,34 l0,-12" class="acc2"/>
    <text x="216" y="60" class="dlblr">toes clawed</text><text x="216" y="72" class="dlbl">(intrinsics weak)</text>
    <text x="216" y="120" class="dlblr">burning sole</text><text x="216" y="132" class="dlbl">heel often spared</text>
    <text x="16" y="206" class="dlbl">Tarsal tunnel · tibial n. · Tinel behind medial malleolus</text>`)
};
const baseDeformity = prev.deformity;
/* same foot-drop drawing, captioned for the lesion that causes it */
const FOOT_DROP_CAPTION = {
  "foot-drop-deep": "Deep fibular n. · eversion kept · numb 1st web only",
  "foot-drop-l5": "L5 root · foot drop + weak inversion & hip abduction"
};
S.deformity = id => {
  if (LL_DEF[id]) return LL_DEF[id];
  if (FOOT_DROP_CAPTION[id] && baseDeformity) return baseDeformity("foot-drop").replace(/(<text x="16" y="206" class="dlbl">)[^<]*/, "$1" + FOOT_DROP_CAPTION[id]);
  return baseDeformity ? baseDeformity(id) : "";
};

S.llScenes = { "femoral-triangle": S.femoralTriangleScene, "adductor-canal": S.adductorCanalScene, gsf: S.gsfScene, lsf: S.lsfScene, "tarsal-tunnel": S.tarsalTunnelScene };
const nets = Object.assign({}, prev.networks || {}, { cruciate: S.netCruciate, trochanteric: S.netTrochanteric, plantar: S.netPlantar });

g.SVG = Object.assign(g.SVG || {}, S, { networks: nets });
})(typeof window !== "undefined" ? window : globalThis);
