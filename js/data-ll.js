/* AnatomyLab · data-ll.js — lower-limb region: region tags for existing content + new
   lower-limb topics in the same shapes as the upper-limb data.
   rg: "ul" (default when missing) · "ll" · "both" (shown in either region). */
(function (g) {
"use strict";
const D = g.DATA;
const tag = (arr, ids, rg) => arr.forEach(x => { if (ids.includes(x.id)) x.rg = rg; });

/* ---------- existing content that belongs to the lower limb (or both) ---------- */
tag(D.SPACES, ["popliteal"], "ll");
tag(D.ANASTOMOSES, ["knee"], "ll");
tag(D.ANASTOMOSES, ["willis"], "both");
tag(D.CROSSSECTIONS, ["thigh", "leg"], "ll");
tag(D.CLINICAL, ["hip-dislocation", "fibular-neck", "leg-cs", "femoral-triangle"], "ll");
tag(D.CLINICAL, ["cs-general"], "both");
tag(D.EMBRYO.anomalies, ["polydactyly", "syndactyly", "phocomelia", "spina-bifida", "pda", "asd-vsd", "abr-subclavian", "avm"], "both");
tag(D.EMBRYO.anomalies, ["ddh"], "ll");
tag(D.VASCULAR.ischemia, ["popliteal-acute"], "ll");
tag(D.VASCULAR.ischemia, ["mca-stroke"], "both");
/* the common fibular lesion now has a site on the lumbosacral plexus and zones on the leg map
   (matching its existing "dorsum of foot + first web space" sign) */
D.LESIONS.forEach(l => { if (l.id === "common-fibular") Object.assign(l, { rg: "ll", site: "br-cf", zones: ["n-sup-fib", "n-deep-fib"] }); });
const LL_Q = [4, 17, 22, 23, 47, 55, 56, 74];
const BOTH_Q = [15, 16, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 75, 76];
D.QUESTIONS.forEach((q, i) => { if (LL_Q.includes(i)) q.rg = "ll"; else if (BOTH_Q.includes(i)) q.rg = "both"; });

/* ---------- 01 · spaces ---------- */
D.SPACES.push(
  {
    id: "femoral-triangle", rg: "ll", name: "Femoral triangle", icon: "🔻", sub: "Anterior thigh · just below the inguinal ligament",
    shape: "Inverted triangle; apex points down to the adductor canal. Holds the femoral sheath (artery, vein, canal) with the femoral nerve lateral to, and outside, the sheath.",
    boundaries: [["Superior (base)", "Inguinal ligament"], ["Lateral", "Medial border of sartorius"], ["Medial", "Medial border of adductor longus"], ["Apex", "Where sartorius crosses adductor longus → adductor canal"]],
    roof: "Fascia lata with the saphenous opening (cribriform fascia) — great saphenous vein passes through it.",
    floor: "Iliopsoas (laterally), pectineus, adductor longus (medially) — gutter-shaped.",
    contents: [
      { name: "Femoral nerve", type: "nerve", note: "Most lateral; outside the femoral sheath; splits into branches within ~4 cm" },
      { name: "Femoral artery", type: "artery", note: "Mid-inguinal point; gives profunda femoris ~4 cm below the ligament" },
      { name: "Femoral vein", type: "vein", note: "Medial to the artery; receives the great saphenous vein" },
      { name: "Femoral canal", type: "lymph", note: "Most medial compartment of the sheath; lymphatics + Cloquet's node" },
      { name: "Deep inguinal nodes", type: "lymph", note: "Drain to external iliac nodes" }
    ],
    communications: ["Above: abdomen, via the femoral ring (deep to the inguinal ligament)", "Apex: adductor canal → adductor hiatus → popliteal fossa"],
    clinical: [
      { t: "Femoral access", d: "Pulse at the mid-inguinal point; vein is ~1 cm medial for central lines; nerve lateral for blocks." },
      { t: "Femoral hernia", d: "Through the femoral ring into the canal, below and lateral to the pubic tubercle; narrow neck → strangulates." }
    ],
    pearl: "Lateral → medial: <b>NAVEL</b> — Nerve, Artery, Vein, Empty space (canal), Lymphatics."
  },
  {
    id: "adductor-canal", rg: "ll", name: "Adductor (Hunter's / subsartorial) canal", icon: "🦵", sub: "Middle third of the medial thigh",
    shape: "Triangular tunnel from the apex of the femoral triangle to the adductor hiatus in adductor magnus.",
    boundaries: [["Anterolateral", "Vastus medialis"], ["Posterior", "Adductor longus and adductor magnus"], ["Roof (anteromedial)", "Sartorius over the vasto-adductor membrane"], ["Exit", "Adductor hiatus → popliteal fossa"]],
    roof: "Sartorius, lying on the vasto-adductor membrane.",
    floor: "Adductor longus and magnus (posterior wall).",
    contents: [
      { name: "Femoral artery", type: "artery", note: "Becomes popliteal at the hiatus; gives descending genicular a." },
      { name: "Femoral vein", type: "vein", note: "Posterior to the artery here" },
      { name: "Saphenous nerve", type: "nerve", note: "Crosses the artery; leaves the canal anteriorly, NOT through the hiatus" },
      { name: "Nerve to vastus medialis", type: "nerve", note: "Upper canal" }
    ],
    communications: ["Proximal: apex of the femoral triangle", "Distal: adductor hiatus → popliteal fossa (vessels only)"],
    clinical: [
      { t: "Adductor canal block", d: "Blocks the saphenous nerve for knee surgery while largely sparing quadriceps power." },
      { t: "Atherosclerosis", d: "The superficial femoral artery at the hiatus is a classic site of stenosis/occlusion in peripheral arterial disease." }
    ],
    pearl: "The saphenous nerve enters the canal but does not leave through the hiatus — it exits medially between sartorius and gracilis."
  },
  {
    id: "gsf", rg: "ll", name: "Greater sciatic foramen", icon: "🍑", sub: "Gluteal region · pelvis → buttock",
    shape: "Gap formed when the sacrospinous and sacrotuberous ligaments convert the greater sciatic notch into a foramen. Piriformis fills it and divides it into upper and lower parts.",
    boundaries: [["Anterolateral", "Greater sciatic notch of the ilium"], ["Posteromedial", "Sacrotuberous ligament"], ["Inferior", "Sacrospinous ligament + ischial spine"], ["Superior", "Anterior sacro-iliac ligament"]],
    roof: "— (foramen) · covered posteriorly by gluteus maximus.",
    floor: "— (foramen) · piriformis passes through it.",
    contents: [
      { name: "Piriformis", type: "muscle", note: "The landmark — everything is above or below it" },
      { name: "Superior gluteal n. + vessels", type: "nerve", note: "ABOVE piriformis" },
      { name: "Sciatic nerve", type: "nerve", note: "Below piriformis (usually)" },
      { name: "Inferior gluteal n. + vessels", type: "nerve", note: "Below piriformis" },
      { name: "Pudendal n. + internal pudendal vessels", type: "nerve", note: "Below piriformis; hook round the ischial spine" },
      { name: "Posterior cutaneous n. of thigh, n. to obturator internus, n. to quadratus femoris", type: "nerve", note: "Below piriformis" }
    ],
    communications: ["Pelvis → gluteal region", "Pudendal structures re-enter the perineum via the lesser sciatic foramen"],
    clinical: [
      { t: "Piriformis syndrome", d: "Sciatic nerve compressed by (or passing through) piriformis → buttock pain and sciatica-like symptoms." },
      { t: "Gluteal injections", d: "Inject in the upper outer quadrant to stay clear of the sciatic nerve below piriformis." }
    ],
    pearl: "Above piriformis: only the superior gluteal nerve and vessels. Below it: everything else."
  },
  {
    id: "lsf", rg: "ll", name: "Lesser sciatic foramen", icon: "🔽", sub: "Gluteal region · buttock → perineum",
    shape: "Small foramen below the sacrospinous ligament, closed by the sacrotuberous ligament; a gateway from the gluteal region into the perineum.",
    boundaries: [["Anterior", "Lesser sciatic notch of the ischium"], ["Superior", "Sacrospinous ligament + ischial spine"], ["Posterior", "Sacrotuberous ligament"]],
    roof: "— (foramen)",
    floor: "— (foramen)",
    contents: [
      { name: "Obturator internus tendon", type: "muscle", note: "Turns 90° around the lesser sciatic notch" },
      { name: "Pudendal nerve", type: "nerve", note: "Re-enters to reach the pudendal (Alcock's) canal" },
      { name: "Internal pudendal vessels", type: "artery", note: "With the nerve" },
      { name: "Nerve to obturator internus", type: "nerve", note: "Supplies the muscle from its perineal surface" }
    ],
    communications: ["Gluteal region ↔ perineum (ischio-anal fossa, pudendal canal)"],
    clinical: [
      { t: "Pudendal nerve block", d: "Needle aimed at the ischial spine (transvaginally) blocks the pudendal nerve for perineal analgesia." }
    ],
    pearl: "Pudendal nerve: out through the greater, back in through the lesser sciatic foramen — it only briefly visits the buttock."
  },
  {
    id: "tarsal-tunnel", rg: "ll", name: "Tarsal tunnel", icon: "🦶", sub: "Behind the medial malleolus",
    shape: "Fibro-osseous tunnel deep to the flexor retinaculum, from the medial malleolus to the calcaneus.",
    boundaries: [["Roof", "Flexor retinaculum (medial malleolus → calcaneus)"], ["Floor", "Medial talus, calcaneus (sustentaculum tali)"], ["Anterior", "Medial malleolus"], ["Posterior", "Calcaneal tuberosity"]],
    roof: "Flexor retinaculum.",
    floor: "Medial surfaces of the talus and calcaneus.",
    contents: [
      { name: "Tibialis posterior tendon", type: "muscle", note: "Tom — most anterior" },
      { name: "Flexor digitorum longus tendon", type: "muscle", note: "Dick" },
      { name: "Posterior tibial artery", type: "artery", note: "And — pulse midway malleolus ↔ Achilles" },
      { name: "Venae comitantes", type: "vein", note: "Very" },
      { name: "Tibial nerve", type: "nerve", note: "Nervous — divides into medial and lateral plantar nerves" },
      { name: "Flexor hallucis longus tendon", type: "muscle", note: "Harry — most posterior" }
    ],
    communications: ["Posterior (deep) compartment of the leg → sole of the foot"],
    clinical: [
      { t: "Tarsal tunnel syndrome", d: "Tibial nerve compression → burning/numb sole, Tinel behind the medial malleolus; heel often spared (calcaneal branch may arise proximally)." },
      { t: "Posterior tibial pulse", d: "Felt halfway between the medial malleolus and the Achilles tendon." }
    ],
    pearl: "Anterior → posterior: <b>Tom, Dick, And Very Nervous Harry</b>."
  }
);

/* ---------- 02 · anastomoses ---------- */
D.ANASTOMOSES.push(
  {
    id: "cruciate", rg: "ll", name: "Cruciate anastomosis", icon: "✚",
    region: "Back of the upper thigh · internal iliac ↔ femoral bridge",
    intro: "A cross-shaped meeting of four arteries behind the femur, at the level of the lesser trochanter, linking the internal iliac system to the profunda femoris.",
    contributors: [
      { v: "Inferior gluteal a.", o: "Internal iliac a.", t: "Descends from above" },
      { v: "Medial circumflex femoral a.", o: "Profunda femoris (usually)", t: "From the medial side" },
      { v: "Lateral circumflex femoral a. (transverse br.)", o: "Profunda femoris", t: "From the lateral side" },
      { v: "First perforating a.", o: "Profunda femoris", t: "Ascends from below" }
    ],
    hierarchy: "Internal iliac → inferior gluteal ∥ external iliac → femoral → profunda femoris → medial + lateral circumflex femoral + 1st perforating.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Each branch supplies its own territory; the junction carries little net flow.", occluded: [], reversed: [], collateral: [] },
      { id: "slow", label: "Gradual femoral / profunda blockage", desc: "Inferior gluteal flow descends through the cross and refills the circumflex and perforating branches — the internal iliac now feeds the thigh.", occluded: ["profunda"], reversed: ["med-circ", "lat-circ-trans", "perf1"], collateral: ["inf-gluteal"], outcome: "A slowly developing proximal block can be bypassed; the thigh survives on the internal iliac." }
    ],
    clinical: [
      { t: "Iliac / femoral occlusion", d: "With the trochanteric and other pelvic links, it is a route around a blocked external iliac or proximal femoral artery." }
    ]
  },
  {
    id: "trochanteric", rg: "ll", name: "Trochanteric anastomosis", icon: "🦴",
    region: "Trochanteric fossa · femoral head supply",
    intro: "Meeting point near the trochanteric fossa that feeds the retinacular arteries running up the femoral neck to the head.",
    contributors: [
      { v: "Superior gluteal a. (descending br.)", o: "Internal iliac a.", t: "From above" },
      { v: "Inferior gluteal a.", o: "Internal iliac a.", t: "From above" },
      { v: "Medial circumflex femoral a.", o: "Profunda femoris", t: "Main source of the retinacular arteries" },
      { v: "Lateral circumflex femoral a. (ascending br.)", o: "Profunda femoris", t: "From the front" }
    ],
    hierarchy: "Anastomosis → retinacular arteries (beneath the capsule's reflected fibres) → femoral head; minor help from the artery of the ligamentum teres (obturator a.).",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Retinacular arteries climb the neck to the head; the artery of the ligamentum teres adds little in adults.", occluded: [], reversed: [], collateral: [] },
      { id: "acute", label: "Displaced intracapsular neck fracture", desc: "The retinacular vessels along the neck are torn. The ligamentum teres artery cannot supply the head on its own.", occluded: ["retinacular", "mcfa"], reversed: [], collateral: ["lig-teres"], outcome: "High risk of avascular necrosis of the femoral head — hence hemiarthroplasty for displaced intracapsular fractures in the elderly." }
    ],
    clinical: [
      { t: "Neck of femur fracture", d: "Intracapsular (subcapital) fractures endanger the head's supply; extracapsular (intertrochanteric) ones do not." }
    ]
  },
  {
    id: "plantar", rg: "ll", name: "Plantar arch", icon: "🦶",
    region: "Sole of the foot · posterior tibial ↔ dorsalis pedis",
    intro: "The deep plantar arch is formed mainly by the lateral plantar artery and completed by the deep plantar branch of dorsalis pedis through the first intermetatarsal space.",
    contributors: [
      { v: "Lateral plantar a.", o: "Posterior tibial a.", t: "Main contributor; curves medially across the bases of the metatarsals" },
      { v: "Deep plantar a.", o: "Dorsalis pedis (anterior tibial)", t: "Dives through the 1st intermetatarsal space to close the arch" },
      { v: "Medial plantar a.", o: "Posterior tibial a.", t: "Smaller; medial sole and big toe" },
      { v: "Plantar metatarsal aa.", o: "Deep plantar arch", t: "Toes" }
    ],
    hierarchy: "Popliteal → posterior tibial → medial + lateral plantar → deep plantar arch ← deep plantar br. ← dorsalis pedis ← anterior tibial.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Both tibial systems feed the arch; the toes receive blood from either side.", occluded: [], reversed: [], collateral: [] },
      { id: "slow", label: "Posterior tibial occlusion", desc: "Dorsalis pedis flow enters the arch through the 1st space and runs backwards into the lateral plantar artery.", occluded: ["post-tibial"], reversed: ["lat-plantar"], collateral: ["dorsalis-pedis", "deep-arch"], outcome: "The forefoot stays perfused if the dorsalis pedis is present (it is absent in a minority)." }
    ],
    clinical: [
      { t: "Diabetic foot", d: "Distal tibial disease is common; palpate both the dorsalis pedis and posterior tibial pulses." }
    ]
  }
);

/* ---------- 04 · nerves (lumbosacral plexus segment ids, see svg-ll.js) ---------- */
const P = {
  fem: ["root-l2", "root-l3", "root-l4", "div-l-post", "br-femoral"],
  obt: ["root-l2", "root-l3", "root-l4", "div-l-ant", "br-obturator"],
  sci: ["root-l4", "root-l5", "root-s1", "root-s2", "root-s3", "trunk-ls", "div-s-ant", "div-s-post", "cord-sciatic"]
};
D.NERVES.push(
  {
    id: "femoral", rg: "ll", name: "Femoral", roots: "L2–L4", cord: "Lumbar plexus · posterior divisions", color: "#fbbf24", path: P.fem,
    course: [
      { where: "Abdomen", d: "Forms within psoas; emerges at its lateral border and runs in the groove between psoas and iliacus (supplies iliacus)." },
      { where: "Inguinal ligament", d: "Passes deep to it, lateral to the femoral sheath (not inside it)." },
      { where: "Femoral triangle", d: "Splits within a few centimetres into anterior (cutaneous, sartorius, pectineus) and posterior (quadriceps, saphenous) branches." },
      { where: "Thigh → leg", d: "Saphenous nerve runs in the adductor canal, then with the great saphenous vein down the medial leg to the medial foot." }
    ],
    motor: ["Iliacus (hip flexion)", "Pectineus (with obturator)", "Sartorius", "Rectus femoris", "Vastus lateralis", "Vastus intermedius", "Vastus medialis"],
    sensory: ["Anterior and medial thigh (anterior cutaneous branches)", "Medial leg and medial foot (saphenous n.)"],
    zones: ["n-ant-thigh", "n-saphenous"],
    lesions: ["Weak knee extension (knee buckles), weak hip flexion, absent knee jerk, numb anterior thigh and medial leg."],
    pearl: "Psoas haematoma or pelvic surgery can catch it before the groin; knee jerk = L3–L4."
  },
  {
    id: "obturator", rg: "ll", name: "Obturator", roots: "L2–L4", cord: "Lumbar plexus · anterior divisions", color: "#fbbf24", path: P.obt,
    course: [
      { where: "Pelvis", d: "Emerges from the MEDIAL border of psoas, runs along the lateral pelvic wall." },
      { where: "Obturator canal", d: "Leaves the pelvis through the obturator canal with the obturator vessels." },
      { where: "Thigh", d: "Divides around adductor brevis into anterior and posterior branches supplying the medial compartment." }
    ],
    motor: ["Adductor longus", "Adductor brevis", "Adductor magnus (adductor part)", "Gracilis", "Obturator externus", "Pectineus (sometimes)"],
    sensory: ["Patch of skin on the medial thigh"],
    zones: ["n-obt"],
    lesions: ["Weak adduction, leg swings outward when walking, numb medial thigh patch."],
    pearl: "Hip pathology can refer pain to the medial KNEE along the obturator nerve — always examine the hip."
  },
  {
    id: "sciatic", rg: "ll", name: "Sciatic", roots: "L4–S3", cord: "Sacral plexus · anterior + posterior divisions", color: "#fbbf24", path: ["br-tibial", "br-cf"].concat(P.sci), // ends at cord-sciatic so a branch tap opens that branch's nerve
    course: [
      { where: "Pelvis", d: "Formed on piriformis from the lumbosacral trunk (L4–L5) and S1–S3." },
      { where: "Gluteal region", d: "Leaves through the greater sciatic foramen BELOW piriformis; runs midway between the greater trochanter and ischial tuberosity." },
      { where: "Posterior thigh", d: "Deep to the long head of biceps femoris; supplies the hamstrings (tibial part) and short head of biceps (fibular part)." },
      { where: "Apex of popliteal fossa", d: "Divides into the tibial and common fibular nerves (level varies — sometimes in the pelvis)." }
    ],
    motor: ["Semitendinosus", "Semimembranosus", "Biceps femoris (long + short head)", "Adductor magnus (hamstring part)", "All muscles below the knee (via its branches)"],
    sensory: ["All of the leg and foot except the medial side (saphenous)"],
    zones: ["n-sural", "n-sup-fib", "n-deep-fib", "n-plantar-med", "n-plantar-lat", "n-calc"],
    lesions: ["Weak knee flexion, flail foot (no dorsi- or plantarflexion), sensory loss below the knee except medially."],
    pearl: "Two nerves in one sheath: the fibular division is more lateral and more often injured (e.g. posterior hip dislocation)."
  },
  {
    id: "tibial", rg: "ll", name: "Tibial", roots: "L4–S3", cord: "Sciatic · anterior divisions", color: "#fbbf24", path: P.sci.filter(x => x !== "div-s-post").concat(["br-tibial"]),
    course: [
      { where: "Popliteal fossa", d: "Most superficial of the central structures (Nerve → Vein → Artery)." },
      { where: "Posterior leg", d: "Passes deep to the soleal arch, runs with the posterior tibial vessels in the deep compartment." },
      { where: "Ankle", d: "Through the tarsal tunnel behind the medial malleolus, between FDL and FHL." },
      { where: "Foot", d: "Divides into medial and lateral plantar nerves (like the median and ulnar in the hand)." }
    ],
    motor: ["Gastrocnemius", "Soleus", "Plantaris", "Popliteus", "Tibialis posterior", "Flexor digitorum longus", "Flexor hallucis longus", "Intrinsic muscles of the sole (via plantar nerves)"],
    sensory: ["Sole (medial + lateral plantar nn.)", "Heel (medial calcaneal branches)", "Contributes to the sural nerve"],
    zones: ["n-plantar-med", "n-plantar-lat", "n-calc"],
    lesions: ["Loss of plantarflexion and inversion, cannot stand on tiptoe, numb sole, clawing from intrinsic weakness."],
    pearl: "Ankle jerk = S1 (gastrocnemius/soleus via the tibial nerve)."
  },
  {
    id: "common-fibular", rg: "ll", name: "Common fibular", roots: "L4–S2", cord: "Sciatic · posterior divisions", color: "#fbbf24", path: P.sci.filter(x => x !== "div-s-ant" && x !== "root-s3").concat(["br-cf"]),
    course: [
      { where: "Popliteal fossa", d: "Follows the medial edge of biceps femoris along the superolateral border." },
      { where: "Fibular neck", d: "Winds subcutaneously around the neck of the fibula, through fibularis longus — the danger point." },
      { where: "Division", d: "Splits into the superficial (lateral compartment) and deep (anterior compartment) fibular nerves." }
    ],
    motor: ["Biceps femoris short head (from the fibular division in the thigh)", "All anterior and lateral compartment muscles (via deep + superficial branches)"],
    sensory: ["Lateral knee and upper lateral leg (lateral sural cutaneous n.)", "Dorsum of the foot and first web space (via its branches)"],
    zones: ["n-sup-fib", "n-deep-fib"],
    lesions: ["Foot drop, weak eversion, steppage gait, numb dorsum of foot and first web space."],
    pearl: "The most commonly injured nerve in the lower limb — subcutaneous at the fibular neck."
  },
  {
    id: "deep-fibular", rg: "ll", name: "Deep fibular", roots: "L4–S1", cord: "Common fibular branch", color: "#fbbf24", path: P.sci.filter(x => x !== "div-s-ant" && x !== "root-s3").concat(["br-cf", "br-deep-fib"]),
    course: [
      { where: "Fibular neck", d: "Branches from the common fibular nerve and pierces extensor digitorum longus." },
      { where: "Anterior compartment", d: "Descends on the interosseous membrane with the anterior tibial artery." },
      { where: "Ankle → foot", d: "Passes under the extensor retinaculum, supplies EDB/EHB, ends in the first web space." }
    ],
    motor: ["Tibialis anterior", "Extensor hallucis longus", "Extensor digitorum longus", "Fibularis tertius", "Extensor digitorum brevis", "Extensor hallucis brevis"],
    sensory: ["First web space (between big toe and 2nd toe)"],
    zones: ["n-deep-fib"],
    lesions: ["Foot drop with eversion preserved; numb first web space only."],
    pearl: "Deep = dorsiflexion + first web space. Superficial = eversion + rest of the dorsum."
  },
  {
    id: "superficial-fibular", rg: "ll", name: "Superficial fibular", roots: "L5–S1", cord: "Common fibular branch", color: "#fbbf24", path: P.sci.filter(x => x !== "div-s-ant" && x !== "root-s3").concat(["br-cf", "br-sup-fib"]),
    course: [
      { where: "Lateral compartment", d: "Runs between the fibularis muscles and supplies them." },
      { where: "Lower leg", d: "Pierces the deep fascia in the distal third and becomes cutaneous." },
      { where: "Foot", d: "Supplies most of the dorsum of the foot and toes (not the first web space)." }
    ],
    motor: ["Fibularis longus", "Fibularis brevis"],
    sensory: ["Lower lateral leg", "Dorsum of the foot (except first web space and lateral edge)"],
    zones: ["n-sup-fib"],
    lesions: ["Weak eversion (sole turns in), numb dorsum of foot; dorsiflexion intact."],
    pearl: "Can be caught where it pierces the fascia — ankle sprains and tight boots."
  },
  {
    id: "sup-gluteal", rg: "ll", name: "Superior gluteal", roots: "L4–S1", cord: "Sacral plexus · posterior divisions", color: "#fbbf24", path: ["root-l4", "root-l5", "root-s1", "trunk-ls", "div-s-post", "br-sup-gluteal"],
    course: [
      { where: "Greater sciatic foramen", d: "The only nerve to leave ABOVE piriformis, with the superior gluteal vessels." },
      { where: "Gluteal region", d: "Runs between gluteus medius and minimus, supplying both, and ends in tensor fasciae latae." }
    ],
    motor: ["Gluteus medius", "Gluteus minimus", "Tensor fasciae latae"],
    sensory: ["None"],
    zones: [],
    lesions: ["Positive Trendelenburg sign — the pelvis drops on the opposite side when standing on the affected leg; waddling gait."],
    pearl: "Stand on the bad leg, the good side sags."
  },
  {
    id: "inf-gluteal", rg: "ll", name: "Inferior gluteal", roots: "L5–S2", cord: "Sacral plexus · posterior divisions", color: "#fbbf24", path: ["root-l5", "root-s1", "root-s2", "trunk-ls", "div-s-post", "br-inf-gluteal"],
    course: [
      { where: "Greater sciatic foramen", d: "Leaves BELOW piriformis with the inferior gluteal vessels." },
      { where: "Gluteal region", d: "Enters the deep surface of gluteus maximus." }
    ],
    motor: ["Gluteus maximus"],
    sensory: ["None"],
    zones: [],
    lesions: ["Difficulty rising from a chair, climbing stairs or running; trunk lurches backward at heel strike."],
    pearl: "Gluteus maximus matters for power, not for walking on the flat."
  }
);
Object.assign(D.SENSORY_ZONES, {
  "ll-l1": "L1 — groin", "ll-l2": "L2 — upper anterior thigh", "ll-l3": "L3 — lower thigh & knee", "ll-l4": "L4 — medial leg & medial malleolus",
  "ll-l5": "L5 — lateral leg & dorsum of foot", "ll-s1": "S1 — lateral foot, heel & sole edge", "ll-s2": "S2 — posterior thigh & calf strip",
  "n-lfcn": "Lateral cutaneous n. of thigh", "n-ant-thigh": "Femoral — anterior cutaneous branches", "n-obt": "Obturator — medial thigh patch",
  "n-saphenous": "Saphenous — medial leg & foot", "n-sup-fib": "Superficial fibular — dorsum of foot", "n-deep-fib": "Deep fibular — first web space",
  "n-sural": "Sural — lateral foot", "n-pcnt": "Posterior cutaneous n. of thigh", "n-calc": "Medial calcaneal — heel",
  "n-plantar-med": "Medial plantar — medial sole", "n-plantar-lat": "Lateral plantar — lateral sole"
});

/* ---------- 07 · lesions ---------- */
D.LESIONS.push(
  {
    id: "deep-fibular-l", rg: "ll", name: "Deep fibular nerve lesion", site: "br-deep-fib", siteLabel: "Deep fibular nerve (anterior compartment / anterior tarsal tunnel)",
    mechanism: "Anterior compartment syndrome, tight shoe straps over the dorsum (anterior tarsal tunnel), tibial fractures.",
    nerves: ["Deep fibular"],
    motor: [["Tibialis anterior, EHL, EDL", "Dorsiflexion and toe extension lost → foot drop"], ["EDB, EHB", "Weak short toe extensors"]],
    spared: "Eversion intact (superficial fibular); plantarflexion and inversion intact (tibial).",
    deformity: { id: "foot-drop-deep", name: "Foot drop", desc: "Foot hangs plantarflexed; eversion still works so the foot is not as inverted as in a common fibular palsy." },
    zones: ["n-deep-fib"],
    signs: ["Numbness confined to the first web space", "Steppage gait"],
    pearl: "First web space numb + foot drop + normal eversion = deep fibular."
  },
  {
    id: "sup-fibular-l", rg: "ll", name: "Superficial fibular nerve lesion", site: "br-sup-fib", siteLabel: "Superficial fibular nerve (lateral compartment / where it pierces the fascia)",
    mechanism: "Inversion ankle sprain, lateral compartment syndrome, fascial entrapment in the lower leg.",
    nerves: ["Superficial fibular"],
    motor: [["Fibularis longus and brevis", "Eversion lost → foot tends to invert"]],
    spared: "Dorsiflexion intact (deep fibular); first web space sensation intact.",
    deformity: { id: "inverted-foot", name: "Inverted foot (eversion lost)", desc: "Unopposed invertors turn the sole inward; dorsiflexion is normal." },
    zones: ["n-sup-fib"],
    signs: ["Numb dorsum of foot, sparing the first web space", "Weak eversion against resistance"],
    pearl: "Eversion weak but dorsiflexion strong — think superficial, not common, fibular."
  },
  {
    id: "tarsal-tunnel-l", rg: "ll", name: "Tibial nerve @ tarsal tunnel", site: "br-tibial", siteLabel: "Tibial nerve under the flexor retinaculum, behind the medial malleolus",
    mechanism: "Space-occupying lesions (ganglion, varicosities), post-traumatic fibrosis, flat foot, tenosynovitis.",
    nerves: ["Tibial → medial + lateral plantar"],
    motor: [["Intrinsic foot muscles", "Weak toe spreading/flexion; clawing in long-standing cases"]],
    spared: "Calf muscles (plantarflexion) and long toe flexors work — their branches leave above the ankle.",
    deformity: { id: "sole-numb", name: "Numb sole ± clawed toes", desc: "Burning sole worse at night or on standing; heel often spared." },
    zones: ["n-plantar-med", "n-plantar-lat"],
    signs: ["Tinel's sign behind the medial malleolus", "Sole paraesthesia, heel often spared"],
    pearl: "The foot's carpal tunnel: tibial nerve ≈ median, flexor retinaculum ≈ transverse carpal ligament."
  },
  {
    id: "femoral-l", rg: "ll", name: "Femoral nerve lesion", site: "br-femoral", siteLabel: "Femoral nerve (pelvis / femoral triangle)",
    mechanism: "Psoas or iliacus haematoma (anticoagulation), pelvic/hip surgery retractors, femoral catheterisation, penetrating groin injury.",
    nerves: ["Femoral → saphenous"],
    motor: [["Quadriceps", "Knee extension lost → knee buckles"], ["Iliacus, sartorius, pectineus", "Weak hip flexion (if lesion is above the inguinal ligament)"]],
    spared: "Hip adduction (obturator) intact; foot and ankle normal.",
    deformity: { id: "knee-buckle", name: "Knee gives way", desc: "Patient locks the knee by pushing the thigh back or walking with a hyperextended knee." },
    zones: ["n-ant-thigh", "n-saphenous"],
    signs: ["Absent knee jerk (L3–L4)", "Numb anterior thigh and medial leg"],
    pearl: "Absent knee jerk + weak quads + normal adduction = femoral nerve; weak adduction too = L3/L4 root or plexus."
  },
  {
    id: "obturator-l", rg: "ll", name: "Obturator nerve lesion", site: "br-obturator", siteLabel: "Obturator nerve (pelvic wall / obturator canal)",
    mechanism: "Pelvic surgery (lymph node dissection), pelvic fracture, obturator hernia, prolonged labour.",
    nerves: ["Obturator"],
    motor: [["Adductor longus, brevis, magnus (adductor part), gracilis", "Weak hip adduction"]],
    spared: "Knee extension intact (femoral); hamstring part of adductor magnus intact (sciatic).",
    deformity: { id: "wide-gait", name: "Wide-based, circumducting gait", desc: "Leg swings outward because the adductors cannot hold it in." },
    zones: ["n-obt"],
    signs: ["Numb medial thigh patch", "Howship–Romberg sign with obturator hernia (medial thigh/knee pain)"],
    pearl: "Isolated adductor weakness after pelvic surgery — think obturator."
  },
  {
    id: "sup-gluteal-l", rg: "ll", name: "Superior gluteal nerve lesion", site: "br-sup-gluteal", siteLabel: "Superior gluteal nerve (above piriformis)",
    mechanism: "Badly placed intramuscular injection, hip surgery (lateral approach), pelvic fracture.",
    nerves: ["Superior gluteal"],
    motor: [["Gluteus medius and minimus", "Hip abduction lost → pelvis drops on the opposite side when standing on the affected leg"], ["Tensor fasciae latae", "Weak abduction / internal rotation"]],
    spared: "Hip extension (gluteus maximus) intact; no sensory loss.",
    deformity: { id: "trendelenburg", name: "Positive Trendelenburg sign", desc: "Standing on the affected leg, the unsupported side of the pelvis sags; waddling (Trendelenburg) gait." },
    zones: [],
    signs: ["Trendelenburg sign", "Lurching / waddling gait"],
    pearl: "The lesion is on the STANCE side, not the side that drops."
  },
  {
    id: "inf-gluteal-l", rg: "ll", name: "Inferior gluteal nerve lesion", site: "br-inf-gluteal", siteLabel: "Inferior gluteal nerve (below piriformis)",
    mechanism: "Posterior hip approach, misplaced injection, pelvic trauma.",
    nerves: ["Inferior gluteal"],
    motor: [["Gluteus maximus", "Weak hip extension → trouble rising from a chair, climbing stairs, running"]],
    spared: "Hip abduction intact; level walking near-normal; no sensory loss.",
    deformity: { id: "glut-max", name: "Gluteus maximus lurch", desc: "Trunk thrown backward at heel strike to keep the centre of gravity behind the hip." },
    zones: [],
    signs: ["Backward trunk lurch", "Weak hip extension (prone, knee flexed)"],
    pearl: "Tested by rising from a chair or climbing stairs, not by walking on the flat."
  },
  {
    id: "sciatic-l", rg: "ll", name: "Sciatic nerve lesion", site: "cord-sciatic", siteLabel: "Sciatic nerve (gluteal region / posterior thigh)",
    mechanism: "Posterior hip dislocation, acetabular fracture, misplaced gluteal injection, hip arthroplasty, piriformis compression.",
    nerves: ["Sciatic → tibial + common fibular"],
    motor: [["Hamstrings (high lesion)", "Weak knee flexion"], ["All muscles below the knee", "Flail foot: no dorsiflexion or plantarflexion"]],
    spared: "Knee extension (femoral) and hip adduction (obturator) intact; medial leg sensation intact (saphenous).",
    deformity: { id: "flail-foot", name: "Flail foot", desc: "Foot hangs without active movement; the patient walks with a steppage gait and relies on the quadriceps." },
    zones: ["n-sural", "n-sup-fib", "n-deep-fib", "n-plantar-med", "n-plantar-lat", "n-calc"],
    signs: ["Absent ankle jerk", "Sensory loss below the knee except the medial side"],
    pearl: "The fibular division is hit hardest (more lateral, tethered at the fibular neck) — partial lesions often look like a fibular palsy."
  },
  {
    id: "l5-radic", rg: "ll", name: "L5 radiculopathy", site: "root-l5", siteLabel: "L5 root (L4/5 disc, lateral recess)",
    mechanism: "Posterolateral L4/5 disc herniation, lateral recess or foraminal stenosis.",
    nerves: ["L5 root → sup. gluteal, sciatic (tibial + fibular parts)"],
    motor: [["Tibialis anterior, EHL", "Weak dorsiflexion, especially of the big toe → foot drop"], ["Tibialis posterior", "Weak INVERSION (tibial n.)"], ["Gluteus medius", "Weak hip abduction"]],
    spared: "Reflexes often normal (no reliable L5 reflex); knee jerk (L3/4) and ankle jerk (S1) usually preserved.",
    deformity: { id: "foot-drop-l5", name: "Foot drop with weak inversion", desc: "Looks like a fibular palsy, but inversion and hip abduction are also weak." },
    zones: ["ll-l5"],
    signs: ["Back pain radiating down the lateral leg to the dorsum and big toe", "Positive straight-leg raise"],
    pearl: "Weak inversion or hip abduction = root (L5), not common fibular nerve."
  }
);
D.LESION_FX_LL = {
  "common-fibular": ["br-deep-fib", "br-sup-fib"], "deep-fibular-l": [], "sup-fibular-l": [], "tarsal-tunnel-l": [],
  "femoral-l": [], "obturator-l": [], "sup-gluteal-l": [], "inf-gluteal-l": [],
  "sciatic-l": ["br-tibial", "br-cf", "br-deep-fib", "br-sup-fib"],
  "l5-radic": ["trunk-ls", "div-s-ant", "div-s-post", "br-sup-gluteal", "br-inf-gluteal", "cord-sciatic", "br-tibial", "br-cf", "br-deep-fib", "br-sup-fib"]
};

/* ---------- 05 · clinical ---------- */
D.CLINICAL.push(
  { id: "nof", rg: "ll", cat: "Fracture", region: "Hip", title: "Neck of femur fracture", anatomy: "Retinacular arteries (mainly from the medial circumflex femoral) run up the neck under the capsule; intracapsular fractures tear them → avascular necrosis of the head.", presentation: "Elderly patient after a fall: shortened, externally rotated leg, cannot bear weight; pain in groin.", pearl: "Displaced intracapsular → replace the head (hemi/total arthroplasty). Extracapsular → fix (DHS / nail) because the head's supply is intact.", tags: ["hip", "AVN", "trochanteric"] },
  { id: "acl", rg: "ll", cat: "Ligament", region: "Knee", title: "ACL tear & the 'unhappy triad'", anatomy: "ACL runs from the anterior tibial plateau to the medial side of the lateral femoral condyle; resists anterior tibial translation. Valgus + rotation also tears the MCL and meniscus.", presentation: "Pivoting injury, 'pop', rapid haemarthrosis, instability; positive Lachman and anterior drawer.", pearl: "Classic triad: ACL + MCL + medial meniscus (lateral meniscus is actually injured more often in acute ACL tears).", tags: ["knee", "ligament"] },
  { id: "achilles", rg: "ll", cat: "Tendon", region: "Ankle", title: "Achilles tendon rupture", anatomy: "Common tendon of gastrocnemius and soleus (± plantaris) inserting on the calcaneal tuberosity; watershed zone 2–6 cm above the insertion.", presentation: "Sudden 'kick' in the heel during push-off, palpable gap, weak plantarflexion (long flexors still flex weakly).", pearl: "Simmonds–Thompson test: squeezing the calf fails to plantarflex the foot. Fluoroquinolones and steroids increase risk.", tags: ["tendon", "tibial"] },
  { id: "ankle-sprain", rg: "ll", cat: "Ligament", region: "Ankle", title: "Inversion ankle sprain", anatomy: "Lateral ligaments tear in order: anterior talofibular (weakest) → calcaneofibular → posterior talofibular.", presentation: "Inversion on a plantarflexed foot; swelling and tenderness anterior to the lateral malleolus.", pearl: "Ottawa rules decide on X-ray. Watch for the base of the 5th metatarsal (fibularis brevis avulsion) and the superficial fibular nerve.", tags: ["ankle", "ATFL"] },
  { id: "gluteal-injection", rg: "ll", cat: "Procedure", region: "Gluteal", title: "Safe intramuscular gluteal injection", anatomy: "The sciatic nerve leaves below piriformis in the lower medial part of the buttock; the superior gluteal nerve runs between medius and minimus.", presentation: "Wrong site → sciatic injury (foot drop, pain) or superior gluteal injury (Trendelenburg gait).", pearl: "Upper outer quadrant, or better the ventrogluteal site (gluteus medius, palm on greater trochanter, fingers to ASIS and iliac crest).", tags: ["sciatic", "injection"] },
  { id: "varicose", rg: "ll", cat: "Vascular", region: "Leg", title: "Varicose veins & saphenous anatomy", anatomy: "Great saphenous vein: anterior to the medial malleolus → medial knee → saphenous opening (SFJ). Small saphenous: behind the lateral malleolus → popliteal vein (SPJ). Perforators link superficial to deep with one-way valves.", presentation: "Dilated tortuous veins, aching, oedema, skin changes, venous ulcers above the medial malleolus.", pearl: "Saphenous nerve lies with the great saphenous vein below the knee; sural nerve with the small saphenous — both at risk in vein surgery.", tags: ["vein", "saphenous"] },
  { id: "bakers", rg: "ll", cat: "Syndrome", region: "Knee", title: "Baker's (popliteal) cyst", anatomy: "Distension of the gastrocnemius–semimembranosus bursa, which often communicates with the knee joint.", presentation: "Swelling in the medial popliteal fossa, usually with arthritis or meniscal tears; rupture mimics DVT (calf pain and swelling).", pearl: "Rule out DVT and popliteal artery aneurysm (pulsatile) before calling it a cyst.", tags: ["popliteal", "bursa"] },
  { id: "femoral-hernia", rg: "ll", cat: "Hernia", region: "Groin", title: "Femoral hernia", anatomy: "Through the femoral ring into the femoral canal: inguinal ligament in front, pectineal ligament behind, lacunar ligament medially, femoral vein laterally.", presentation: "Lump below and lateral to the pubic tubercle, often in older women; high strangulation risk because the ring is narrow and rigid.", pearl: "Inguinal hernias are above and medial to the pubic tubercle; femoral below and lateral. Always repair femoral hernias.", tags: ["hernia", "femoral canal"] }
);

/* ---------- 06 · embryology ---------- */
D.EMBRYO.anomalies.push(
  { id: "clubfoot", rg: "ll", name: "Clubfoot (talipes equinovarus)", mech: "Abnormal development of the hindfoot and soft tissues; foot is plantarflexed (equinus), hindfoot in varus, forefoot adducted, with cavus.", facts: "Commonest serious foot anomaly, boys > girls, ~half bilateral; associated with spina bifida and oligohydramnios. Ponseti serial casting ± Achilles tenotomy.", tag: "Foot" }
);
D.EMBRYO.llDev = {
  title: "Lower-limb rotation & dermatomes",
  points: [
    "Lower limb buds appear about 2 days after the upper ones, opposite L1–S2 segments.",
    "Week 7: the lower limb rotates about 90° MEDIALLY (the upper limb rotates laterally).",
    "Result: knee and extensor compartment face forwards, big toe lies medially (the preaxial border), flexors face backwards.",
    "Dermatomes therefore spiral: L1–L3 cross the front of the thigh, L4 lands on the medial leg and big toe side, L5 on the lateral leg and dorsum, S1 on the lateral foot and sole, S2 up the back of the thigh.",
    "The 'ventral' (flexor) muscles end up posterior — which is why the tibial nerve comes from anterior divisions yet supplies the back of the leg."
  ],
  pearl: "Pre-axial border: thumb in the arm, big toe in the leg. Medial rotation of the leg explains why the sole faces down and back."
};

/* ---------- quiz ---------- */
const LLQ = [
  { tag: "spaces", stem: "From lateral to medial, the contents of the femoral triangle are:", opts: ["Femoral nerve, artery, vein, canal", "Femoral artery, nerve, vein, canal", "Femoral vein, artery, nerve, canal", "Femoral canal, vein, artery, nerve"], a: 0, explain: "NAVEL — Nerve, Artery, Vein, Empty space (canal), Lymphatics." },
  { tag: "spaces", stem: "Which structure lies OUTSIDE the femoral sheath?", opts: ["Femoral artery", "Femoral vein", "Femoral nerve", "Femoral canal"], a: 2, explain: "The femoral nerve lies lateral to the sheath, deep to the iliac fascia." },
  { tag: "spaces", stem: "Which nerve enters the adductor canal but does NOT pass through the adductor hiatus?", opts: ["Tibial", "Saphenous", "Obturator", "Common fibular"], a: 1, explain: "The saphenous nerve leaves the canal medially, between sartorius and gracilis." },
  { tag: "spaces", stem: "The only structures leaving the greater sciatic foramen ABOVE piriformis are the:", opts: ["Sciatic nerve and inferior gluteal vessels", "Superior gluteal nerve and vessels", "Pudendal nerve and internal pudendal vessels", "Posterior cutaneous nerve of thigh"], a: 1, explain: "Everything else exits below piriformis." },
  { tag: "spaces", stem: "Which tendon passes through the lesser sciatic foramen?", opts: ["Piriformis", "Obturator externus", "Obturator internus", "Quadratus femoris"], a: 2, explain: "Obturator internus turns around the lesser sciatic notch to reach the greater trochanter." },
  { tag: "spaces", stem: "In the tarsal tunnel, the most posterior structure is the:", opts: ["Tibialis posterior tendon", "Posterior tibial artery", "Tibial nerve", "Flexor hallucis longus tendon"], a: 3, explain: "Tom, Dick, And Very Nervous Harry — Harry (FHL) is last." },
  { tag: "flow", stem: "The cruciate anastomosis connects the inferior gluteal artery with branches of the:", opts: ["Obturator artery", "Profunda femoris", "Popliteal artery", "External pudendal artery"], a: 1, explain: "Medial and lateral circumflex femoral and first perforating arteries — all from the profunda femoris." },
  { tag: "flow", stem: "The main blood supply to the adult femoral head comes from the:", opts: ["Artery of the ligamentum teres", "Medial circumflex femoral artery (retinacular branches)", "Inferior gluteal artery", "Nutrient artery of the femur"], a: 1, explain: "Retinacular arteries from the medial circumflex femoral run up the neck under the capsule." },
  { tag: "flow", stem: "The deep plantar arch is formed mainly by the:", opts: ["Medial plantar artery", "Lateral plantar artery", "Dorsalis pedis", "Fibular artery"], a: 1, explain: "Completed medially by the deep plantar branch of dorsalis pedis." },
  { tag: "nerves", stem: "The femoral nerve arises from:", opts: ["Anterior divisions of L2–L4", "Posterior divisions of L2–L4", "L4–S3", "L4–S1"], a: 1, explain: "Posterior divisions of L2–L4 → femoral; anterior divisions → obturator." },
  { tag: "nerves", stem: "Which nerve supplies the short head of biceps femoris?", opts: ["Tibial part of sciatic", "Common fibular part of sciatic", "Inferior gluteal", "Obturator"], a: 1, explain: "The only hamstring muscle supplied by the fibular division." },
  { tag: "nerves", stem: "Numbness only in the first web space of the FOOT localises to the:", opts: ["Superficial fibular nerve", "Deep fibular nerve", "Sural nerve", "Saphenous nerve"], a: 1, explain: "The deep fibular nerve ends as a cutaneous branch to the first web space." },
  { tag: "nerves", stem: "The tibial nerve divides into its terminal branches:", opts: ["At the popliteal fossa", "At the fibular neck", "In the tarsal tunnel / under the flexor retinaculum", "At the soleal arch"], a: 2, explain: "Into the medial and lateral plantar nerves." },
  { tag: "nerves", stem: "The saphenous nerve is a branch of the:", opts: ["Obturator nerve", "Tibial nerve", "Femoral nerve", "Common fibular nerve"], a: 2, explain: "It supplies the medial leg and medial foot." },
  { tag: "nerves", stem: "Gluteus medius and minimus are supplied by the:", opts: ["Inferior gluteal nerve", "Superior gluteal nerve", "Sciatic nerve", "Nerve to quadratus femoris"], a: 1, explain: "Superior gluteal nerve (L4–S1), which also supplies tensor fasciae latae." },
  { tag: "lesions", stem: "When standing on the RIGHT leg, the LEFT side of the pelvis drops. The injured nerve is the:", opts: ["Left superior gluteal", "Right superior gluteal", "Right inferior gluteal", "Left femoral"], a: 1, explain: "Trendelenburg: the weak abductors are on the stance side." },
  { tag: "lesions", stem: "Foot drop with WEAK INVERSION suggests:", opts: ["Common fibular nerve palsy", "Deep fibular nerve palsy", "L5 radiculopathy", "Superficial fibular nerve palsy"], a: 2, explain: "Tibialis posterior (inversion) is tibial-nerve supplied but L5-heavy." },
  { tag: "lesions", stem: "After a posterior hip dislocation, which deficit is most likely?", opts: ["Absent knee jerk", "Foot drop", "Weak hip adduction", "Numb anterior thigh"], a: 1, explain: "The sciatic nerve (especially its fibular division) lies behind the joint." },
  { tag: "lesions", stem: "A psoas haematoma causes weak knee extension and an absent knee jerk. Which sensory area is numb?", opts: ["Dorsum of foot", "Sole", "Anterior thigh and medial leg", "Lateral foot"], a: 2, explain: "Femoral nerve: anterior cutaneous branches + saphenous." },
  { tag: "lesions", stem: "Burning sole with a positive Tinel sign behind the medial malleolus suggests:", opts: ["Tarsal tunnel syndrome", "Morton's neuroma", "L5 radiculopathy", "Sural neuropathy"], a: 0, explain: "Tibial nerve under the flexor retinaculum — the foot's carpal tunnel." },
  { tag: "lesions", stem: "Difficulty climbing stairs with normal walking on the flat after a posterior hip approach suggests injury to the:", opts: ["Superior gluteal nerve", "Inferior gluteal nerve", "Obturator nerve", "Femoral nerve"], a: 1, explain: "Gluteus maximus is needed for powerful hip extension." },
  { tag: "clinical", stem: "A displaced intracapsular femoral neck fracture in an 80-year-old is usually treated by arthroplasty because:", opts: ["The fracture cannot be reduced", "Retinacular arteries are torn → high AVN risk", "The sciatic nerve is at risk", "The bone is too soft for screws"], a: 1, explain: "The head loses its blood supply." },
  { tag: "clinical", stem: "The Simmonds–Thompson test is used to diagnose:", opts: ["ACL tear", "Achilles tendon rupture", "Meniscal tear", "Tarsal tunnel syndrome"], a: 1, explain: "Calf squeeze fails to plantarflex the foot." },
  { tag: "clinical", stem: "In an inversion ankle sprain, the first ligament to tear is the:", opts: ["Calcaneofibular", "Posterior talofibular", "Anterior talofibular", "Deltoid"], a: 2, explain: "ATFL is the weakest and is tight in plantarflexion." },
  { tag: "clinical", stem: "A femoral hernia emerges:", opts: ["Above and medial to the pubic tubercle", "Below and lateral to the pubic tubercle", "Through the deep inguinal ring", "Through the obturator canal"], a: 1, explain: "Inguinal hernias are above and medial." },
  { tag: "clinical", stem: "The great saphenous vein passes:", opts: ["Behind the lateral malleolus", "In front of the medial malleolus", "Behind the medial malleolus", "Through the tarsal tunnel"], a: 1, explain: "The small saphenous vein passes behind the lateral malleolus." },
  { tag: "embryo", stem: "During development the lower limb rotates:", opts: ["90° laterally", "90° medially", "180° medially", "It does not rotate"], a: 1, explain: "That brings the big toe medial and the extensors to the front." },
  { tag: "embryo", stem: "Clubfoot (talipes equinovarus) is classically treated first with:", opts: ["Immediate tendon transfer", "Ponseti serial casting", "Pavlik harness", "Observation only"], a: 1, explain: "Pavlik harness is for DDH." },
  { tag: "embryo", stem: "Which dermatome covers the medial leg and medial malleolus?", opts: ["L3", "L4", "L5", "S1"], a: 1, explain: "L5 is lateral leg/dorsum, S1 the lateral foot." },
  { tag: "vascular", stem: "The dorsalis pedis pulse is felt:", opts: ["Behind the medial malleolus", "Lateral to the EHL tendon on the dorsum of the foot", "Medial to the EHL tendon at the ankle", "Over the 5th metatarsal base"], a: 1, explain: "Between EHL and EDL tendons, over the navicular/cuneiforms." },
  { tag: "dissect", stem: "Which leg compartment contains tibialis posterior?", opts: ["Anterior", "Lateral", "Superficial posterior", "Deep posterior"], a: 3, explain: "With FDL, FHL and the tibial nerve/posterior tibial vessels." }
];
LLQ.forEach((q, i) => { q.rg = "ll"; q.id = "ll" + i; D.QUESTIONS.push(q); });
})(typeof window !== "undefined" ? window : globalThis);
