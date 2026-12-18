/* AnatomyLab · svg-regions.js — spaces/fossae scenes, cross-sections, dissection */
(function (g) {
"use strict";
const S = {};
const st = (id, inner, part) => `<g class="struct hit" data-struct="${id}"${part ? ` data-part="${part}"` : ""}>${inner}</g>`;
const lbl = (x, y, t, cls = "lbl-s", anchor = "start") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${t}</text>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="var(--sv-line)" stroke-width="1" fill="none"/>`;

/* ============ AXILLA / DISSECTION SCENE (anterior right shoulder) ============ */
S.axillaScene = function () {
  let o = `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg" id="axilla-svg">
  <style>
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:1.5}
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.5;opacity:.92}
    .musc-d{fill:var(--muscle-d);stroke:var(--ink);stroke-width:1.5;opacity:.92}
    .ghost{opacity:.45}
    .art{fill:none;stroke:var(--artery);stroke-width:8;stroke-linecap:round}
    .art-b{fill:none;stroke:var(--artery);stroke-width:4;stroke-linecap:round}
    .vein{fill:none;stroke:var(--vein);stroke-width:9;stroke-linecap:round;opacity:.9}
    .vein-s{fill:none;stroke:var(--vein);stroke-width:4;stroke-linecap:round;opacity:.85}
    .nerve{fill:none;stroke:var(--nerve);stroke-width:6;stroke-linecap:round}
    .nerve-s{fill:none;stroke:var(--nerve);stroke-width:3.5;stroke-linecap:round}
    .nerve-d{fill:none;stroke:var(--nerve);stroke-width:4;stroke-linecap:round;stroke-dasharray:6 4;opacity:.8}
    .fasc{fill:var(--fascia);opacity:.16;stroke:var(--fascia);stroke-width:1.5;stroke-dasharray:5 4}
    .node{fill:var(--lymph);stroke:var(--lymph-d);stroke-width:1.2}
    .skin{fill:var(--skin);opacity:.28;stroke:var(--skin-d);stroke-width:2}
    .struct.faded{opacity:.06;pointer-events:none}
  </style>`;
  /* skin */
  o += st("skin", `<path class="skin" d="M60,80 L250,64 C300,52 350,50 380,64 C410,76 424,98 430,130 L448,540 L372,540 L356,300 C352,268 340,246 318,238 L240,252 L60,240 Z"/>`, "base");
  /* ribs + serratus (medial wall) */
  o += st("serratus", `<g>
    <path d="M70,120 C100,112 130,112 152,120 M70,152 C100,144 130,144 152,152 M70,184 C100,176 130,176 152,184 M70,216 C100,208 130,208 152,216" fill="none" stroke="var(--bone-line)" stroke-width="7" opacity=".7"/>
    <path d="M152,112 L176,120 L152,132 L176,144 L152,156 L176,168 L152,180 L176,192 L152,204 L176,216 L152,228 L196,236 L196,112 Z" class="musc-d"/>
    ${lbl(70, 106, "Ribs 1–5 + serratus anterior (medial wall)")}</g>`, "med-wall");
  /* clavicle + coracoid (apex) */
  o += st("clavicle-bone", `<path class="bone" d="M150,70 L360,56 L364,70 L154,84 Z"/><circle cx="352" cy="106" r="9" class="bone"/>${lbl(150, 62, "Clavicle · apex = clavicle + scapula + 1st rib")}`, "apex");
  /* humerus (lateral wall) */
  o += st("humerus-bone", `<path class="bone" d="M396,118 L420,116 L436,420 L412,424 Z"/><path d="M404,130 L410,180" stroke="var(--bone-line)" stroke-width="2" fill="none"/>${lbl(440, 150, "Humerus", "lbl-s")}${lbl(440, 164, "(intertubercular groove", "lbl-xs")}${lbl(440, 176, "= lateral wall)", "lbl-xs")}`, "lat-wall");
  /* posterior wall ghosts */
  o += st("postwall", `<g class="ghost">
    <path class="musc-d" d="M300,140 L380,120 L390,160 L310,180 Z"/>
    <path class="musc-d" d="M300,210 L388,190 L394,214 L306,232 Z"/>
    <path class="musc-d" d="M220,240 C260,236 320,228 380,214 L386,238 C330,252 270,258 224,258 Z"/>
    ${lbl(222, 278, "Posterior wall: subscapularis · teres major · latissimus dorsi")}</g>`, "post-wall");
  /* deep muscles */
  o += st("subclavius", `<path class="musc-d" d="M250,78 L340,70 L342,80 L252,88 Z"/>`);
  o += st("pecminor", `<path class="musc-d" d="M180,150 L268,128 L340,112 L344,132 L270,152 L186,172 Z"/>${lbl(186, 190, "Pectoralis minor (divides axillary a. into 3 parts)")}`, "ant-wall");
  o += st("coracobrachialis", `<path class="musc-d" d="M348,116 C360,140 372,170 380,210 L392,250 L378,256 C368,216 356,180 342,150 Z"/>`);
  o += st("biceps", `<path class="musc-d" d="M352,130 C368,160 380,200 388,250 C394,290 398,330 400,370 L380,376 C374,330 368,290 360,250 C352,210 344,170 338,140 Z"/>${lbl(404, 330, "Biceps")}`);
  o += st("brachialis", `<path class="musc-d" d="M384,300 C392,330 398,360 402,400 L416,396 C412,356 406,326 398,296 Z"/>`);
  /* superficial muscles */
  o += st("pecmajor", `<path class="musc" d="M150,90 C200,84 240,88 280,100 L392,140 L388,168 C330,180 260,190 200,196 C170,198 150,190 148,170 Z" stroke-dasharray="7 4"/>${lbl(160, 130, "Pectoralis major (reflected)")}`, "ant-wall");
  o += st("deltoid", `<path class="musc" d="M262,60 C310,48 356,50 384,66 C404,78 416,96 420,118 L400,150 C380,120 350,100 310,92 C290,88 272,80 262,60 Z"/>${lbl(300, 44, "Deltoid")}`);
  /* fascia */
  o += st("clavipectoral", `<path class="fasc" d="M240,84 L352,72 L360,140 L250,160 Z"/>`);
  o += st("brachial-fascia", `<path class="fasc" d="M360,240 L446,250 L452,540 L372,540 Z"/>`);
  /* neurovascular */
  o += st("ax-vein", `<path class="vein" d="M282,96 C290,124 302,150 320,176 C336,198 352,220 366,246 C376,268 384,306 390,346 L394,400"/>${lbl(240, 300, "Axillary v.")}`, "vein");
  o += st("ax-art", `<g>
    <path class="art" d="M300,92 C306,120 314,136 322,148" data-part="art-1"/>
    <path class="art" d="M322,148 C332,166 342,182 352,196" data-part="art-2"/>
    <path class="art" d="M352,196 C362,212 372,226 382,240 C392,262 400,300 406,340 L410,400" data-part="art-3"/>
    <path class="art-b" d="M310,118 L282,124 M332,162 L306,148 M340,176 L300,196 M362,210 L330,230 M372,228 C388,224 396,216 400,206"/>
    ${lbl(416, 250, "Axillary a.")}${lbl(416, 264, "parts 1·2·3", "lbl-xs")}</g>`, "artery");
  o += st("cords", `<g>
    <path class="nerve" d="M310,100 C322,128 336,152 352,176"/>
    <path class="nerve" d="M300,104 C310,132 322,158 338,182"/>
    <path class="nerve-d" d="M316,96 C328,124 342,150 358,176"/>
    ${lbl(250, 120, "Cords: lat / med / post")}</g>`, "cords");
  o += st("terminal-n", `<g>
    <path class="nerve-s" d="M352,176 C360,186 368,196 376,210 C384,240 390,280 394,330 L396,420"/>
    <path class="nerve-s" d="M352,176 C360,190 366,204 372,220 M338,182 C348,196 360,210 372,220 M372,220 C382,244 390,280 396,330 L400,420"/>
    <path class="nerve-s" d="M338,182 C348,204 356,228 362,252 C368,290 372,330 374,380 L376,440"/>
    <path class="nerve-d" d="M358,176 C370,200 380,224 388,250 M358,176 C372,186 386,192 398,196"/>
    ${lbl(416, 440, "Median / ulnar / MC", "lbl-xs")}</g>`, "cords");
  o += st("long-thoracic", `<path class="nerve-s" d="M196,120 L196,240"/>${lbl(150, 250, "Long thoracic n.")}`, "longthoracic");
  /* superficial veins / cutaneous */
  o += st("cephalic", `<path class="vein-s" d="M350,100 C358,130 366,170 376,220 C388,270 398,320 406,380"/>`);
  o += st("basilic", `<path class="vein-s" d="M370,260 C374,300 378,340 380,400"/>`);
  o += st("mcv", `<path class="vein-s" d="M380,430 C388,422 396,422 404,430"/>`);
  o += st("cutn", `<path class="nerve-s" d="M300,60 C310,80 318,100 322,120 M280,64 C288,84 294,104 298,124" opacity=".6"/><path class="nerve-s" d="M360,250 C364,290 366,330 368,380" opacity=".6"/>`);
  /* nodes */
  o += st("nodes", `<g>
    <circle cx="232" cy="208" r="6" class="node"/><circle cx="244" cy="216" r="6" class="node"/><circle cx="226" cy="220" r="6" class="node"/>
    <circle cx="330" cy="238" r="6" class="node"/><circle cx="342" cy="244" r="6" class="node"/>
    <circle cx="398" cy="206" r="6" class="node"/><circle cx="408" cy="214" r="6" class="node"/>
    <circle cx="300" cy="212" r="6" class="node"/><circle cx="312" cy="220" r="6" class="node"/>
    <circle cx="296" cy="108" r="6" class="node"/><circle cx="306" cy="114" r="6" class="node"/>
    ${lbl(210, 236, "Axillary nodes (5 groups)")}</g>`, "nodes");
  o += lbl(350, 552, "Anterior view · right shoulder & axilla — click structures, or peel layers in Dissection mode", "lbl-s", "middle");
  o += `</svg>`;
  return o;
};

/* ============ QUADRANGULAR / TRIANGULAR SPACES (posterior shoulder) ============ */
S.quadScene = function () {
  let o = `<svg viewBox="0 0 660 500" xmlns="http://www.w3.org/2000/svg" id="quad-svg">
  <style>
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:1.5}
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.5;opacity:.9}
    .space{stroke-width:2;stroke-dasharray:6 4}
    .art{fill:none;stroke:var(--artery);stroke-width:5;stroke-linecap:round}
    .nerve{fill:none;stroke:var(--nerve);stroke-width:5;stroke-linecap:round}
  </style>`;
  /* scapula + humerus */
  o += `<path class="bone" d="M120,150 L392,140 L396,154 L124,164 Z"/>`;
  o += `<path class="bone" d="M140,164 L388,156 L300,380 Z" opacity=".85"/>`;
  o += `<circle cx="462" cy="170" r="26" class="bone"/><path class="bone" d="M450,196 L474,194 L486,470 L462,472 Z"/>`;
  o += lbl(120, 136, "Scapular spine"); lbl(150, 300, "Scapula (posterior)");
  o += lbl(492, 170, "Surgical neck");
  /* muscles */
  o += st("teresminor", `<path class="musc" d="M360,196 L452,180 L458,202 L366,218 Z"/>${lbl(300, 190, "Teres minor")}`, "q-sup");
  o += st("teresmajor", `<path class="musc" d="M310,300 L456,246 L464,270 L318,324 Z"/>${lbl(250, 320, "Teres major")}`, "q-inf");
  o += st("tricepslong", `<path class="musc" d="M398,200 L420,198 L424,470 L400,472 Z"/>${lbl(330, 460, "Long head triceps")}`, "q-med");
  /* spaces */
  o += st("qspace", `<path class="space" d="M422,206 L450,200 L452,242 L424,246 Z" fill="rgba(var(--accent-rgb),.22)" stroke="var(--accent)"/>${lbl(492, 224, "QUADRANGULAR", "lbl-b")}${lbl(492, 238, "axillary n. + PCHA", "lbl-xs")}`, "qspace");
  o += st("tspace", `<path class="space" d="M340,214 L398,206 L398,250 L348,262 Z" fill="rgba(74,106,148,.2)" stroke="var(--vein)"/>${lbl(240, 232, "TRIANGULAR SPACE", "lbl-b")}${lbl(240, 246, "circumflex scapular a.", "lbl-xs")}`, "tspace");
  o += st("tinterval", `<path class="space" d="M422,258 L452,252 L456,300 L426,306 Z" fill="rgba(107,79,138,.22)" stroke="var(--violet)"/>${lbl(492, 282, "TRIANGULAR INTERVAL", "lbl-b")}${lbl(492, 296, "radial n. + profunda brachii", "lbl-xs")}`, "tinterval");
  /* contents */
  o += st("axn", `<path class="nerve" d="M380,214 L452,210 C470,214 478,224 476,240"/>`, "axn");
  o += st("pcha", `<path class="art" d="M380,228 L452,226 C468,230 474,238 472,250"/>`, "pcha");
  o += st("circscap", `<path class="art" d="M360,232 C380,230 392,232 398,236 C380,252 350,262 320,264"/>`, "circscap");
  o += st("radialn", `<path class="nerve" d="M400,272 L456,268 C466,300 470,340 472,400"/>`, "radialn");
  o += st("profunda", `<path class="art" d="M400,284 L452,282 C460,314 464,352 466,408"/>`, "profunda");
  o += lbl(330, 486, "Posterior view · spaces between teres minor, teres major, long triceps & humerus", "lbl-s", "middle");
  o += `</svg>`;
  return o;
};

/* ============ CUBITAL FOSSA (anterior elbow) ============ */
S.cubitalScene = function () {
  let o = `<svg viewBox="0 0 660 520" xmlns="http://www.w3.org/2000/svg" id="cubital-svg">
  <style>
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.5;opacity:.9}
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:1.5}
    .art{fill:none;stroke:var(--artery);stroke-width:7;stroke-linecap:round}
    .nerve{fill:none;stroke:var(--nerve);stroke-width:6;stroke-linecap:round}
    .vein{fill:none;stroke:var(--vein);stroke-width:6;stroke-linecap:round;opacity:.9}
    .tendon{fill:none;stroke:var(--bone);stroke-width:9;stroke-linecap:round}
    .ghost{opacity:.3}
  </style>`;
  /* floor ghosts */
  o += `<g id="cub-floor" class="ghost"><path class="musc" d="M280,180 L340,180 L344,262 L284,262 Z"/><path class="musc" d="M344,262 L420,242 L400,332 L348,302 Z"/>${lbl(286, 250, "Brachialis")}${lbl(356, 320, "Supinator")}</g>`;
  /* biceps + tendon */
  o += `<path class="musc" d="M280,20 C320,16 350,24 360,60 C368,100 366,140 356,170 L300,170 C290,140 284,100 280,60 Z"/>`;
  o += st("tendon", `<path class="tendon" d="M322,170 L334,256"/><circle cx="348" cy="268" r="8" class="bone"/>${lbl(356, 262, "Biceps tendon → radial tuberosity")}`, "tendon");
  /* epicondyles + base line */
  o += `<circle cx="218" cy="208" r="12" class="bone"/><circle cx="446" cy="208" r="12" class="bone"/>`;
  o += `<path d="M218,208 L446,208" stroke="var(--faint)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  o += lbl(150, 196, "Medial epicondyle") + lbl(452, 196, "Lateral epicondyle");
  /* boundaries */
  o += st("brachioradialis", `<path class="musc" d="M446,200 C460,240 450,300 420,360 C400,400 380,440 370,480 L340,470 C352,430 368,390 386,350 C410,300 420,250 424,208 Z"/>${lbl(452, 330, "Brachioradialis", "lbl-s")}${lbl(452, 344, "(lateral border)", "lbl-xs")}`, "lat-border");
  o += st("pronator", `<path class="musc" d="M218,200 C240,240 270,300 300,360 C316,400 330,440 336,480 L306,490 C296,446 280,404 262,364 C236,308 214,254 200,214 Z"/>${lbl(120, 330, "Pronator teres")}${lbl(120, 344, "(medial border)", "lbl-xs")}`, "med-border");
  /* fossa */
  o += st("fossa", `<path d="M218,208 L446,208 L336,470 Z" fill="rgba(var(--accent-rgb),.1)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 4"/>`, "fossa");
  /* contents */
  o += st("brachial-a", `<path class="art" d="M300,20 L306,120 C310,170 316,220 322,268 C340,300 356,340 366,400 L372,480 M322,268 C306,300 292,340 284,400 L280,480"/>${lbl(330, 300, "Brachial a. → radial + ulnar")}`, "artery");
  o += st("median-n", `<path class="nerve" d="M272,20 L278,120 C282,170 288,220 294,268 C296,300 296,330 292,360 L288,440"/>${lbl(180, 290, "Median n.")}`, "nerve");
  o += st("radial-n", `<path class="nerve" d="M420,180 C424,210 426,240 424,268 C420,310 414,350 408,400 L404,460 M424,268 C410,286 398,300 388,318 C378,340 370,360 364,390" stroke-dasharray="0"/>${lbl(430, 250, "Radial n. (deep to BR)", "lbl-xs")}${lbl(430, 262, "→ superficial + PIN", "lbl-xs")}`, "radial");
  /* roof overlay */
  o += `<g id="cub-roof" class="ghost"><path class="vein" d="M400,140 C384,170 360,200 330,210 C300,200 276,180 252,150 M330,210 L326,240"/><path d="M330,240 C300,258 276,272 258,286 M330,240 C310,268 296,286 286,302" stroke="var(--fascia)" stroke-width="3" fill="none" opacity=".7"/>${lbl(340, 150, "Median cubital v. (roof)")}${lbl(200, 300, "Bicipital aponeurosis", "lbl-xs")}</g>`;
  o += lbl(330, 508, "Anterior elbow · lateral→medial: Tendon, Artery, Nerve (TAN) · roof/floor toggles below", "lbl-s", "middle");
  o += `</svg>`;
  return o;
};

/* ============ POPLITEAL FOSSA (posterior knee) ============ */
S.poplitealScene = function () {
  let o = `<svg viewBox="0 0 660 540" xmlns="http://www.w3.org/2000/svg" id="pop-svg">
  <style>
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.5;opacity:.9}
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:1.5}
    .art{fill:none;stroke:var(--artery);stroke-width:8;stroke-linecap:round}
    .vein{fill:none;stroke:var(--vein);stroke-width:9;stroke-linecap:round;opacity:.9}
    .nerve{fill:none;stroke:var(--nerve);stroke-width:7;stroke-linecap:round}
    .ghost{opacity:.3}
  </style>`;
  /* floor ghost */
  o += `<g id="pop-floor" class="ghost"><path class="bone" d="M280,180 L390,180 L380,300 L290,300 Z" opacity=".5"/><path class="musc" d="M290,330 L380,330 L370,400 L300,400 Z"/>${lbl(300, 320, "Femur / capsule / popliteus (floor)")}</g>`;
  /* boundaries */
  o += st("bicepsfem", `<path class="musc" d="M470,20 C460,80 448,140 430,200 L408,224 L390,210 C408,150 420,90 428,20 Z"/>${lbl(476, 90, "Biceps femoris")}${lbl(476, 104, "(superolateral)", "lbl-xs")}`, "sup-lat");
  o += st("semimem", `<path class="musc" d="M200,20 C210,80 224,140 244,200 L262,224 L282,210 C262,150 250,90 244,20 Z"/><path d="M232,20 C240,90 252,150 268,210" stroke="var(--ink)" stroke-width="4" fill="none"/>${lbl(60, 90, "Semimembranosus")}${lbl(60, 104, "+ semitendinosus", "lbl-xs")}${lbl(60, 118, "(superomedial)", "lbl-xs")}`, "sup-med");
  o += st("gastrolat", `<path class="musc" d="M430,330 C446,380 456,440 460,510 L420,514 C414,446 404,390 392,344 Z"/>${lbl(466, 420, "Gastroc lat.")}`, "inf-lat");
  o += st("gastromed", `<path class="musc" d="M240,330 C224,380 214,440 210,510 L250,514 C256,446 266,390 278,344 Z"/>${lbl(60, 420, "Gastroc med.")}`, "inf-med");
  /* diamond */
  o += st("diamond", `<path d="M262,224 L408,224 L430,330 L335,430 L240,330 Z" fill="rgba(var(--accent-rgb),.1)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 4"/>`, "fossa");
  /* deepest → superficial */
  o += st("pop-art", `<path class="art" d="M350,120 C352,180 352,240 350,300 C348,350 344,390 340,420 C330,450 322,480 318,510 M340,420 C350,450 356,480 360,510"/>${lbl(360, 300, "Popliteal a. (DEEPEST)")}`, "artery");
  o += st("pop-vein", `<path class="vein" d="M368,130 C370,190 368,250 364,310 C360,360 356,400 352,430"/>${lbl(380, 250, "Popliteal v.")}`, "vein");
  o += st("tibial-n", `<path class="nerve" d="M330,100 C332,170 332,240 330,310 C328,370 326,420 324,480 M330,300 C322,340 316,380 312,430"/>${lbl(180, 250, "Tibial n. (most superficial)")}`, "nerve");
  o += st("common-fib", `<path class="nerve" d="M416,60 C408,120 398,170 388,214 C398,240 412,258 428,270 C436,310 440,350 442,400"/><circle cx="432" cy="268" r="9" class="bone"/>${lbl(448, 250, "Common fibular n.")}${lbl(448, 264, "→ fibular neck", "lbl-xs")}`, "fibular");
  /* roof */
  o += `<g id="pop-roof" class="ghost"><path d="M262,224 L408,224 L430,330 L335,430 L240,330 Z" fill="var(--fascia)" opacity=".18"/><path class="vein" d="M335,510 C335,460 335,410 335,360 C335,345 340,335 352,330" stroke-width="4"/>${lbl(344, 480, "Small saphenous v. (roof)")}</g>`;
  o += lbl(330, 532, "Posterior knee · shallow→deep: tibial Nerve → popliteal Vein → popliteal Artery", "lbl-s", "middle");
  o += `</svg>`;
  return o;
};

/* ============ CROSS-SECTIONS ============ */
const XS = {
  arm: {
    r: 225, bones: [{ cx: 280, cy: 300, r: 50, label: "Humerus" }],
    comps: [
      { id: "arm-ant", d: "M70,250 C90,120 180,60 280,58 C380,60 470,120 490,250 L340,268 C320,250 300,244 280,244 C260,244 240,250 220,268 Z", label: "ANTERIOR (flexor)", lx: 280, ly: 100 },
      { id: "arm-post", d: "M70,300 C80,420 170,495 280,498 C390,495 480,420 490,300 L340,330 C320,352 300,358 280,358 C260,358 240,352 220,330 Z", label: "POSTERIOR (extensor)", lx: 280, ly: 460 }],
    septa: ["M70,275 L230,295", "M490,275 L330,295"],
    muscles: [
      { d: "M180,120 C230,95 330,95 380,120 C390,160 370,190 280,192 C190,190 170,160 180,120 Z", label: "Biceps", lx: 280, ly: 150 },
      { d: "M200,210 C240,196 320,196 360,210 C350,240 310,250 280,250 C250,250 210,240 200,210 Z", label: "Brachialis", lx: 280, ly: 230 },
      { d: "M150,340 C200,320 230,330 250,350 L250,430 C200,440 160,410 150,340 Z", label: "Triceps long", lx: 196, ly: 392 },
      { d: "M330,350 C350,330 380,320 410,340 C420,410 380,440 330,430 Z", label: "Triceps lat.", lx: 372, ly: 392 }],
    nv: [
      { x: 196, y: 214, t: "artery", label: "Brachial a." }, { x: 176, y: 238, t: "nerve", label: "Median n." },
      { x: 186, y: 330, t: "nerve", label: "Ulnar n." }, { x: 330, y: 362, t: "nerve", label: "Radial n." },
      { x: 350, y: 380, t: "artery", label: "Profunda brachii" }, { x: 96, y: 180, t: "vein", label: "Basilic v." }, { x: 468, y: 170, t: "vein", label: "Cephalic v." }]
  },
  forearm: {
    r: 225, bones: [{ cx: 170, cy: 300, r: 34, label: "Radius" }, { cx: 390, cy: 308, r: 30, label: "Ulna" }],
    comps: [
      { id: "fa-ant", d: "M70,260 C80,140 170,60 280,58 C390,60 480,140 490,260 L400,290 L204,290 Z", label: "ANTERIOR (flexor–pronator)", lx: 280, ly: 100 },
      { id: "fa-post", d: "M70,320 C80,430 170,498 280,500 C390,498 480,430 490,320 L400,330 L204,330 Z", label: "POSTERIOR (extensor)", lx: 300, ly: 460 },
      { id: "fa-wad", d: "M70,260 L204,290 L204,330 L70,320 C60,300 60,280 70,260 Z", label: "MOBILE WAD", lx: 118, ly: 300 }],
    septa: ["M204,300 L360,308"],
    muscles: [
      { d: "M180,150 C220,130 260,130 280,150 C270,180 230,190 200,185 Z", label: "PT", lx: 232, ly: 165 },
      { d: "M290,140 C320,128 350,130 360,150 C350,175 320,180 300,172 Z", label: "FCR/PL", lx: 326, ly: 158 },
      { d: "M370,160 C400,150 430,160 440,185 C430,210 400,215 380,205 Z", label: "FCU", lx: 406, ly: 188 },
      { d: "M220,210 C270,196 330,196 370,212 C360,240 300,248 250,244 Z", label: "FDS", lx: 300, ly: 226 },
      { d: "M230,258 C280,248 340,248 380,262 L370,285 L240,285 Z", label: "FDP / FPL", lx: 305, ly: 272 },
      { d: "M180,350 C210,338 240,342 250,362 C240,385 210,390 190,382 Z", label: "Supinator", lx: 214, ly: 368 },
      { d: "M270,380 C320,366 380,368 420,388 C410,420 340,430 290,420 Z", label: "Extensors", lx: 345, ly: 402 },
      { d: "M96,250 C120,240 150,244 160,262 C150,282 120,286 100,278 Z", label: "BR / ECRL", lx: 128, ly: 266 }],
    nv: [
      { x: 252, y: 240, t: "nerve", label: "Median n." }, { x: 372, y: 250, t: "nerve", label: "Ulnar n." }, { x: 384, y: 262, t: "artery", label: "Ulnar a." },
      { x: 280, y: 296, t: "nerve", label: "AIN" }, { x: 135, y: 270, t: "nerve", label: "Radial (sup.)" }, { x: 185, y: 345, t: "nerve", label: "PIN" }, { x: 142, y: 288, t: "artery", label: "Radial a." }]
  },
  thigh: {
    r: 225, bones: [{ cx: 280, cy: 290, r: 48, label: "Femur" }],
    comps: [
      { id: "th-ant", d: "M70,250 C90,120 180,60 280,58 C380,60 470,120 490,250 L360,262 C330,240 300,236 280,236 C260,236 230,240 200,262 Z", label: "ANTERIOR (extensor)", lx: 280, ly: 100 },
      { id: "th-med", d: "M490,250 C495,300 490,350 470,390 L360,340 C380,320 390,300 388,282 Z", label: "MEDIAL (adductor)", lx: 440, ly: 320 },
      { id: "th-post", d: "M70,300 C80,420 170,495 280,498 C390,495 460,440 470,390 L360,340 C330,360 300,366 280,366 C260,366 230,360 200,340 L70,300 Z", label: "POSTERIOR (flexor)", lx: 280, ly: 460 }],
    septa: ["M490,270 L330,290", "M70,280 L230,290", "M470,390 L320,330"],
    muscles: [
      { d: "M220,110 C260,95 300,95 340,110 C345,150 320,170 280,172 C240,170 215,150 220,110 Z", label: "Rectus femoris", lx: 280, ly: 140 },
      { d: "M130,170 C160,150 190,155 200,180 C195,215 165,225 140,215 Z", label: "Vastus lat.", lx: 166, ly: 192 },
      { d: "M360,180 C390,160 420,165 430,190 C425,225 395,235 370,225 Z", label: "Vastus med.", lx: 396, ly: 200 },
      { d: "M220,200 C260,188 300,188 340,200 C330,228 290,236 280,236 C270,236 230,228 220,200 Z", label: "Vastus int.", lx: 280, ly: 218 },
      { d: "M400,130 C430,120 455,130 460,155 C450,180 425,185 405,175 Z", label: "Sartorius", lx: 430, ly: 155 },
      { d: "M420,300 C450,290 470,300 475,325 C465,350 440,355 425,345 Z", label: "Adductors", lx: 448, ly: 325 },
      { d: "M150,400 C190,380 230,385 240,410 C230,440 190,450 160,440 Z", label: "Biceps fem.", lx: 196, ly: 418 },
      { d: "M270,410 C310,395 350,400 360,425 C350,455 310,462 280,452 Z", label: "Semitend./mem.", lx: 314, ly: 432 }],
    nv: [
      { x: 400, y: 240, t: "artery", label: "Femoral a." }, { x: 414, y: 252, t: "vein", label: "Femoral v." },
      { x: 330, y: 330, t: "artery", label: "Profunda fem." }, { x: 280, y: 400, t: "nerve", label: "Sciatic n." }, { x: 452, y: 270, t: "nerve", label: "Saphenous n." }]
  },
  leg: {
    r: 225, bones: [{ cx: 330, cy: 220, r: 55, label: "Tibia" }, { cx: 170, cy: 330, r: 20, label: "Fibula" }],
    comps: [
      { id: "lg-ant", d: "M140,120 C180,80 240,60 300,62 L300,170 C280,180 260,200 250,230 L180,200 C160,170 145,145 140,120 Z", label: "ANTERIOR", lx: 220, ly: 130 },
      { id: "lg-lat", d: "M70,250 C75,200 100,150 140,120 C145,145 160,170 180,200 L185,310 L150,330 C110,320 80,290 70,250 Z", label: "LATERAL", lx: 118, ly: 250 },
      { id: "lg-spost", d: "M150,380 C180,440 240,490 300,498 C380,495 460,430 480,340 L400,330 C360,360 300,370 250,360 Z", label: "SUPERFICIAL POSTERIOR", lx: 320, ly: 450 },
      { id: "lg-dpost", d: "M185,310 L250,230 C270,260 300,280 340,285 L400,330 C360,360 300,370 250,360 L150,380 L150,330 Z", label: "DEEP POSTERIOR", lx: 290, ly: 330 }],
    septa: ["M140,120 L180,200 L185,310 L150,330", "M300,170 L300,220", "M250,230 L340,285", "M150,330 L150,380"],
    muscles: [
      { d: "M230,110 C260,95 290,100 300,125 C290,150 260,158 240,150 Z", label: "Tibialis ant.", lx: 264, ly: 130 },
      { d: "M180,150 C205,138 230,142 238,165 C230,188 205,195 188,186 Z", label: "EHL / EDL", lx: 210, ly: 170 },
      { d: "M96,230 C120,218 145,222 152,245 C145,268 120,275 102,266 Z", label: "Fibularis long.", lx: 124, ly: 248 },
      { d: "M110,290 C132,280 152,284 158,304 C150,322 130,328 114,320 Z", label: "Fibularis brev.", lx: 134, ly: 306 },
      { d: "M220,420 C260,400 320,400 360,420 C350,455 290,465 240,455 Z", label: "Gastroc + soleus", lx: 292, ly: 436 },
      { d: "M280,300 C310,290 340,295 350,315 C340,335 310,340 290,332 Z", label: "Tib. post. / FDL", lx: 314, ly: 318 },
      { d: "M200,340 C225,330 250,334 256,352 C248,370 225,376 208,368 Z", label: "FHL", lx: 228, ly: 356 }],
    nv: [
      { x: 232, y: 228, t: "nerve", label: "Deep fibular n." }, { x: 246, y: 240, t: "artery", label: "Ant. tibial a." },
      { x: 138, y: 300, t: "nerve", label: "Sup. fibular n." }, { x: 282, y: 345, t: "nerve", label: "Tibial n." },
      { x: 296, y: 356, t: "artery", label: "Post. tibial a." }, { x: 200, y: 320, t: "artery", label: "Fibular a." }]
  }
};
S.crossSection = function (level) {
  const X = XS[level]; if (!X) return "";
  const nvColor = { artery: "var(--artery)", vein: "var(--vein)", nerve: "var(--nerve)" };
  let o = `<svg viewBox="0 0 560 560" xmlns="http://www.w3.org/2000/svg" id="xs-svg">
  <style>
    .skinring{fill:var(--sv-fill);stroke:var(--skin);stroke-width:7;opacity:.95}
    .fascring{fill:none;stroke:var(--fascia);stroke-width:2.5;stroke-dasharray:7 5;opacity:.8}
    .comp{stroke-width:1.5;opacity:.5;transition:opacity .2s}
    .comp:hover{opacity:.8}
    .bone{fill:var(--bone);stroke:var(--bone-line);stroke-width:2}
    .musc{fill:var(--muscle);stroke:var(--ink);stroke-width:1.2;opacity:.85}
    .septa{stroke:var(--fascia);stroke-width:3;fill:none;opacity:.9}
    .nvdot{stroke:var(--sv-fill);stroke-width:2}
  </style>`;
  o += `<circle cx="280" cy="280" r="${X.r}" class="skinring"/><circle cx="280" cy="280" r="${X.r - 14}" class="fascring"/>`;
  const compFill = { "arm-ant": "var(--accent)", "arm-post": "var(--violet)", "fa-ant": "var(--accent)", "fa-post": "var(--violet)", "fa-wad": "var(--pink)", "th-ant": "var(--accent)", "th-med": "var(--pink)", "th-post": "var(--violet)", "lg-ant": "var(--accent)", "lg-lat": "var(--pink)", "lg-spost": "var(--violet)", "lg-dpost": "var(--vein)" };
  X.comps.forEach(c => { o += `<path d="${c.d}" class="comp hit" data-comp="${c.id}" fill="${compFill[c.id] || "var(--accent)"}" stroke="${compFill[c.id] || "var(--accent)"}"/>`; });
  X.septa.forEach(d => { o += `<path d="${d}" class="septa"/>`; });
  X.muscles.forEach(m => { o += `<path d="${m.d}" class="musc"/>`; });
  X.bones.forEach(b => { o += `<circle cx="${b.cx}" cy="${b.cy}" r="${b.r}" class="bone"/>`; });
  X.comps.forEach(c => { o += lbl(c.lx, c.ly, c.label, "lbl-xs", "middle"); });
  X.muscles.forEach(m => { o += lbl(m.lx, m.ly, m.label, "lbl-xs", "middle"); });
  X.bones.forEach(b => { o += lbl(b.cx, b.cy + 4, b.label, "lbl-s", "middle"); });
  X.nv.forEach(n => { o += `<g class="hit" data-nv="${n.label}"><circle cx="${n.x}" cy="${n.y}" r="7" fill="${nvColor[n.t]}" class="nvdot"/><circle cx="${n.x}" cy="${n.y}" r="13" fill="transparent"/></g>`; });
  o += lbl(280, 548, "Axial slice · click a compartment or a vessel/nerve dot · anterior is UP", "lbl-s", "middle");
  o += `</svg>`;
  return o;
};
/* sagittal / coronal schematic plane indicator */
S.planeView = function (level, plane) {
  const names = { arm: "Arm", forearm: "Forearm", thigh: "Thigh", leg: "Leg" };
  const isLeg = level === "thigh" || level === "leg";
  const limb = isLeg
    ? `<path d="M120,30 C150,26 170,40 172,80 L176,200 C178,240 176,280 172,320 L168,420 L120,424 L116,320 C112,280 110,240 112,200 L116,80 C116,50 112,36 120,30 Z" fill="var(--sv-fill)" stroke="var(--sv-line)" stroke-width="2"/>`
    : `<path d="M120,30 C150,26 170,40 172,80 L176,200 C178,240 176,280 172,320 L168,420 L120,424 L116,320 C112,280 110,240 112,200 L116,80 C116,50 112,36 120,30 Z" fill="var(--sv-fill)" stroke="var(--sv-line)" stroke-width="2"/>`;
  const cutY = 210;
  const line = plane === "axial"
    ? `<path d="M96,${cutY} L200,${cutY}" stroke="var(--accent)" stroke-width="3" stroke-dasharray="8 5"/><text x="206" y="${cutY + 4}" class="lbl-s">axial plane</text>`
    : plane === "sagittal"
      ? `<path d="M144,20 L144,430" stroke="var(--accent)" stroke-width="3" stroke-dasharray="8 5"/><text x="152" y="40" class="lbl-s">sagittal plane</text>`
      : `<path d="M144,20 L144,430" stroke="var(--pink)" stroke-width="3" stroke-dasharray="8 5" transform="rotate(90 144 225)"/><text x="152" y="40" class="lbl-s">coronal plane</text>`;
  return `<svg viewBox="0 0 300 460" xmlns="http://www.w3.org/2000/svg"><style>.lbl-s{fill:var(--muted);font-size:11px}</style>
    ${limb}${line}
    <text x="144" y="452" text-anchor="middle" class="lbl-s">${names[level]} — ${plane} cut</text></svg>`;
};

g.SVG = Object.assign(g.SVG || {}, S);
g.XS = XS;
})(typeof window !== "undefined" ? window : globalThis);
