/* AnatomyLab · data-core.js — spaces, anastomoses, cross-sections, dissection */
(function (g) {
"use strict";

/* ============ 1 · ANATOMICAL SPACES & FOSSAE ============ */
const SPACES = [
  {
    id: "axilla", name: "Axilla", icon: "🔺",
    sub: "The pyramid-shaped gateway between neck and upper limb",
    shape: "Truncated pyramid with an apex, base and four walls. Everything travelling between the neck/thorax and the upper limb passes through it.",
    boundaries: [
      ["Apex (cervico-axillary canal)", "Clavicle (anterior), superior border of scapula (posterior), outer border of 1st rib (medial)"],
      ["Base", "Concave skin + axillary fascia, stretched between anterior and posterior axillary folds"],
      ["Anterior wall", "Pectoralis major, pectoralis minor + subclavius, clavipectoral fascia"],
      ["Posterior wall", "Subscapularis, teres major, latissimus dorsi (over the scapula)"],
      ["Medial wall", "Upper 4–5 ribs + intercostals, covered by serratus anterior"],
      ["Lateral wall", "Intertubercular (bicipital) groove of humerus; coracobrachialis + short head of biceps"]
    ],
    roof: "Axillary fascia (base, pointing down) — continuous with pectoral fascia; suspended by the clavipectoral fascia (suspensory ligament of axilla).",
    floor: "For a pyramid standing on its head the 'floor' is the apex at the cervico-axillary canal — the bony ring of clavicle, scapula and 1st rib.",
    contents: [
      { name: "Axillary artery — 3 parts (by pectoralis minor)", type: "artery", note: "1st part: superior thoracic a. · 2nd: thoraco-acromial trunk + lateral thoracic a. · 3rd: subscapular a., anterior + posterior circumflex humeral aa." },
      { name: "Axillary vein", type: "vein", note: "Medial to the artery; formed by basilic + brachial veins at the lower border of teres major; becomes subclavian at the 1st rib." },
      { name: "Cords of brachial plexus + branches", type: "nerve", note: "Lateral, posterior, medial cords named around the 2nd part of the artery." },
      { name: "Axillary lymph nodes (5 groups)", type: "lymph", note: "Pectoral (anterior), subscapular (posterior), humeral (lateral), central, apical — drains upper limb, breast, upper trunk wall." },
      { name: "Long thoracic nerve", type: "nerve", note: "Runs on serratus anterior across the medial wall — exposed and vulnerable." },
      { name: "Intercostobrachial nerve (T2)", type: "nerve", note: "Crosses the axilla to the medial arm — the 'armpit-to-arm' sensory bridge." },
      { name: "Fat", type: "other", note: "Packs the space; allows limb movement." }
    ],
    communications: [
      "Apex → root of neck / posterior triangle (subclavian vessels, plexus trunks)",
      "Quadrangular space → posterior shoulder (axillary n. + post. circumflex humeral a.)",
      "Triangular space → infraspinous fossa (circumflex scapular a.)",
      "Triangular interval → posterior arm (radial n. + profunda brachii a.)",
      "Distally → arm fascial compartments and cubital fossa",
      "Clavipectoral fascia pierced by cephalic vein, thoraco-acromial a., lateral pectoral n., lymphatics"
    ],
    clinical: [
      { t: "Breast cancer & axillary clearance", d: "Lymph from the breast (~75%) drains to pectoral nodes → central → apical. Clearance risks lymphoedema of the arm, and injury to long thoracic n. (winged scapula), thoracodorsal n. (weak latissimus) and intercostobrachial n. (medial arm numbness)." },
      { t: "Axillary artery compression", d: "Compress against the humerus in the lateral wall (arm abducted) to control distal upper-limb bleeding." },
      { t: "Axillary nerve block", d: "The plexus branches lie in a fascial sheath around the artery — but the musculocutaneous nerve has usually already left the sheath (in coracobrachialis), so block it separately." }
    ],
    pearl: "Artery branches by parts: <b>1-2-3</b> branches from parts 1-2-3. Mnemonic: “<b>S</b>crew <b>T</b>he <b>L</b>awyer, <b>S</b>ave <b>A</b> <b>P</b>atient” — Superior thoracic, Thoraco-acromial, Lateral thoracic, Subscapular, Anterior & Posterior circumflex humeral."
  },
  {
    id: "quadrangular", name: "Quadrangular space", icon: "⬛",
    sub: "The axillary nerve's escape hatch to the deltoid",
    shape: "A four-sided window in the posterior shoulder wall, seen from behind.",
    boundaries: [
      ["Superior", "Teres minor (subscapularis when viewed from the front)"],
      ["Inferior", "Teres major"],
      ["Medial", "Long head of triceps brachii"],
      ["Lateral", "Surgical neck of the humerus"]
    ],
    roof: "Posterior: teres minor + deltoid / shoulder joint capsule. Anterior: subscapularis.",
    floor: "It is a true pass-through space — the 'floor' is the surgical neck of humerus laterally.",
    contents: [
      { name: "Axillary nerve (C5–C6)", type: "nerve", note: "From posterior cord; winds around the surgical neck deep to deltoid." },
      { name: "Posterior circumflex humeral artery + vein", type: "artery", note: "From 3rd part of axillary artery; anastomoses with anterior circumflex humeral." }
    ],
    communications: ["Axilla → posterior scapular region & deltoid region", "Links with the anastomosis around the surgical neck (ant. + post. circumflex humeral aa.)"],
    clinical: [
      { t: "Surgical neck fracture", d: "The axillary nerve hugs the bone here → deltoid paralysis (loss of abduction 15–90°) + 'regimental badge' sensory loss over the lower deltoid." },
      { t: "Anterior shoulder dislocation", d: "The humeral head displaces anteroinferiorly, stretching the axillary nerve. Always test badge-area sensation before and after reduction." },
      { t: "Quadrangular space syndrome", d: "Fibrous bands / hypertrophied muscle compress the nerve in overhead athletes — dull shoulder pain, deltoid weakness, badge-area paraesthesia." }
    ],
    pearl: "Contents = <b>AN + PCHA</b>. The nerve that rounds the surgical neck is the one you test after every shoulder dislocation."
  },
  {
    id: "triangular", name: "Triangular space", icon: "🔻",
    sub: "The medial window — a pure vascular corridor",
    shape: "Three-sided gap medial to the long head of triceps (upper triangular space).",
    boundaries: [
      ["Superior", "Teres minor (subscapularis from the front)"],
      ["Inferior", "Teres major"],
      ["Lateral", "Long head of triceps brachii"]
    ],
    roof: "Teres minor / subscapularis depending on view.",
    floor: "Pass-through to the infraspinous fossa of the scapula.",
    contents: [
      { name: "Circumflex scapular artery", type: "artery", note: "Branch of the subscapular a. (3rd part of axillary); curves around the lateral scapular border into the infraspinous fossa." }
    ],
    communications: ["Axilla → infraspinous fossa", "Key limb of the scapular anastomosis (with suprascapular + dorsal scapular aa.)"],
    clinical: [
      { t: "Collateral lifeline", d: "If the axillary/subclavian axis is slowly ligated between the thyrocervical trunk and subscapular a., flow reverses through this artery to keep the arm perfused — see the Flow module." }
    ],
    pearl: "Triangular <b>space</b> = artery only (circumflex scapular). Triangular <b>interval</b> = nerve + artery (radial + profunda brachii). Don't swap them."
  },
  {
    id: "tri-interval", name: "Triangular interval", icon: "🔽",
    sub: "Where the radial nerve dives into the posterior arm",
    shape: "Lower triangular space, below teres major and lateral to the long head of triceps.",
    boundaries: [
      ["Superior", "Teres major"],
      ["Medial", "Long head of triceps brachii"],
      ["Lateral", "Humerus / lateral head of triceps"]
    ],
    roof: "Teres major (posterior view).",
    floor: "Opens directly into the posterior compartment of the arm.",
    contents: [
      { name: "Radial nerve (C5–T1)", type: "nerve", note: "Continuation of the posterior cord; enters the radial (spiral) groove." },
      { name: "Profunda brachii artery", type: "artery", note: "Deep artery of the arm; runs with the radial nerve in the groove; gives radial + middle collateral aa." }
    ],
    communications: ["Axilla → posterior compartment of arm → radial groove → lateral compartment → anterior elbow"],
    clinical: [
      { t: "Crutch palsy", d: "Pressure in the axilla compresses the posterior cord/radial nerve before it enters the interval → wrist drop WITH triceps weakness." },
      { t: "Midshaft humeral fracture", d: "Injures the radial nerve further along, in the groove → wrist drop with triceps SPARED (its branches leave earlier)." }
    ],
    pearl: "Track the radial nerve: posterior cord → <b>triangular interval</b> → radial groove → pierces lateral intermuscular septum → front of lateral epicondyle → splits into superficial sensory + deep motor (PIN)."
  },
  {
    id: "cubital", name: "Cubital fossa", icon: "📐",
    sub: "The anterior elbow triangle — venepuncture central",
    shape: "Triangular depression on the front of the elbow, apex pointing distally.",
    boundaries: [
      ["Superior (base)", "Imaginary line between the medial and lateral epicondyles"],
      ["Lateral", "Medial border of brachioradialis"],
      ["Medial", "Lateral border of pronator teres"],
      ["Apex", "Where brachioradialis overlaps pronator teres (distally)"]
    ],
    roof: "Skin + superficial fascia (median cubital vein, medial & lateral cutaneous nerves of forearm) + deep fascia reinforced by the bicipital aponeurosis.",
    floor: "Brachialis (proximomedially) + supinator (distolaterally).",
    contents: [
      { name: "Biceps Tendon", type: "muscle", note: "Most lateral of the central trio; dives to the radial tuberosity." },
      { name: "Brachial Artery", type: "artery", note: "Middle of the trio; bifurcates into radial + ulnar aa. at the neck of radius. Pulse + BP auscultation point." },
      { name: "Median Nerve", type: "nerve", note: "Most medial; exits between the two heads of pronator teres." },
      { name: "Radial nerve (at the lateral edge)", type: "nerve", note: "Deep to brachioradialis; splits into superficial (sensory) branch + deep branch (→ PIN through supinator)." },
      { name: "Median cubital vein (in the roof)", type: "vein", note: "Links cephalic → basilic; the classic venepuncture vein." }
    ],
    communications: ["Arm (brachial vessels, median n.) → forearm", "Roof veins connect superficial cephalic/basilic systems to deep veins via perforators"],
    clinical: [
      { t: "Venepuncture safety", d: "The bicipital aponeurosis ('grace of God') separates the median cubital vein from the brachial artery + median nerve beneath — the reason this is the safest big vein to hit." },
      { t: "Supracondylar fracture", d: "Common in children (fall on outstretched hand). The proximal fragment's sharp anterior edge threatens the brachial artery and median nerve → Volkmann ischaemic contracture if missed." },
      { t: "PIN entrapment", d: "The deep branch of the radial nerve dives through supinator under the arcade of Frohse — a compression site causing finger drop without sensory loss." }
    ],
    pearl: "Lateral → medial: <b>T</b>endon, <b>A</b>rtery, <b>N</b>erve (TAN). Full version: “<b>R</b>eally <b>N</b>eed <b>B</b>eer <b>T</b>o <b>B</b>e <b>A</b>t <b>M</b>y <b>N</b>icest” — Radial Nerve, Biceps Tendon, Brachial Artery, Median Nerve."
  },
  {
    id: "popliteal", name: "Popliteal fossa", icon: "💠",
    sub: "The diamond behind the knee — NVA from shallow to deep",
    shape: "Diamond-shaped hollow behind the knee joint.",
    boundaries: [
      ["Superolateral", "Biceps femoris"],
      ["Superomedial", "Semimembranosus (with semitendinosus riding on it)"],
      ["Inferolateral", "Lateral head of gastrocnemius (+ plantaris)"],
      ["Inferomedial", "Medial head of gastrocnemius"]
    ],
    roof: "Skin + superficial fascia (small saphenous vein, posterior femoral cutaneous n.) + tough popliteal (deep) fascia.",
    floor: "Popliteal surface of femur, oblique popliteal ligament (joint capsule), fascia over popliteus.",
    contents: [
      { name: "Tibial Nerve (most superficial)", type: "nerve", note: "Straight continuation of sciatic; runs down the midline, exits deep to soleus; gives sural + motor branches to gastroc/soleus/plantaris/popliteus." },
      { name: "Popliteal Vein (middle)", type: "vein", note: "Lateral then superficial to the artery; receives small saphenous vein." },
      { name: "Popliteal Artery (deepest)", type: "artery", note: "Closest to bone; continuation of femoral a. through adductor hiatus; ends as anterior tibial a. + tibioperoneal trunk; 5 genicular branches." },
      { name: "Common fibular nerve", type: "nerve", note: "Hugs the medial edge of biceps femoris tendon → winds around the fibular neck (superficial, fracture-prone)." },
      { name: "Popliteal lymph nodes", type: "lymph", note: "Along the vein; drain leg + lateral foot." }
    ],
    communications: ["Adductor hiatus → femoral vessels from thigh", "Deep to soleus → posterior leg compartments", "Anterior tibial a. passes over interosseous membrane → anterior leg", "Sciatic n. arrives from gluteal region / posterior thigh"],
    clinical: [
      { t: "Popliteal pulse", d: "Deepest structure — palpate with knee flexed, fingers pressed deep into the fossa. A bounding pulse suggests aneurysm (2nd most common aneurysm site)." },
      { t: "Knee dislocation / supracondylar femoral fracture", d: "The artery is tethered at adductor hiatus and soleus arch — displacement tears it. Acute popliteal occlusion is limb-threatening: genicular collaterals are NOT enough." },
      { t: "Common fibular nerve at fibular neck", d: "Fractures, tight casts, crossed-leg compression → foot drop + loss of eversion + dorsal foot numbness." },
      { t: "Baker's cyst", d: "Distension of the gastrocnemius–semimembranosus bursa; can rupture and mimic DVT ('pseudothrombophlebitis')." }
    ],
    pearl: "Superficial → deep: <b>N</b>erve, <b>V</b>ein, <b>A</b>rtery — the artery hugs the bone (which is why knee dislocations kill it). Opposite order to the femoral triangle's lateral→medial NAV."
  }
];

/* ============ 2 · BLOOD FLOW & ANASTOMOSES ============ */
const ANASTOMOSES = [
  {
    id: "scapular", name: "Scapular anastomosis", icon: "🪽",
    region: "Around the scapula · subclavian ↔ axillary bridge",
    intro: "A three-vessel network over the dorsum of the scapula that bridges the 1st part of the subclavian artery to the 3rd part of the axillary artery — the classic collateral route when the main axis is slowly occluded.",
    contributors: [
      { v: "Suprascapular a.", o: "Thyrocervical trunk ← 1st part of subclavian", t: "Supraspinous & infraspinous fossae, shoulder joint" },
      { v: "Dorsal scapular a.", o: "3rd part of subclavian (or deep branch of transverse cervical)", t: "Medial scapular border, rhomboids, levator scapulae" },
      { v: "Circumflex scapular a.", o: "Subscapular a. ← 3rd part of axillary", t: "Infraspinous fossa via triangular space" }
    ],
    hierarchy: "Subclavian → thyrocervical trunk → suprascapular ∥ subclavian → dorsal scapular ∥ axillary(3) → subscapular → circumflex scapular. All three meet in the infraspinous fossa.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "All three feed the network antegrade; the scapular muscles and shoulder joint are perfused from both ends of the axis.", occluded: [], reversed: [], collateral: [] },
      { id: "ligation", label: "Ligate axis between thyrocervical trunk & subscapular a.", desc: "Slow ligation (or gradual atherosclerosis) lets collaterals dilate: subclavian(1) → thyrocervical → suprascapular + dorsal scapular → scapular network → circumflex scapular flows BACKWARD → subscapular → axillary(3) → arm. The upper limb survives.", occluded: ["axis-mid"], reversed: ["circumflex", "subscapular"], collateral: ["suprascap", "dorsal-scap", "circumflex", "subscapular"], outcome: "Arm perfused via reversed flow through the circumflex scapular artery. This ONLY works if occlusion is gradual enough for collaterals to enlarge." }
    ],
    clinical: [
      { t: "Ligation rule", d: "Subclavian/axillary ligation is survivable BETWEEN the thyrocervical trunk and subscapular origins — never between the subscapular and profunda brachii origins without another route." },
      { t: "Coarctation collateral", d: "In aortic coarctation the same network runs in reverse to feed the intercostals → rib notching on CXR." }
    ]
  },
  {
    id: "elbow", name: "Elbow anastomosis", icon: "💪",
    region: "Around the elbow · brachial ↔ radial/ulnar bridge",
    intro: "Four descending-to-ascending arterial pairs around the elbow keep the forearm alive if the brachial artery is occluded distal to the profunda brachii origin.",
    contributors: [
      { v: "Radial collateral a. (descending)", o: "Profunda brachii ← brachial", t: "Meets radial recurrent a." },
      { v: "Middle collateral a. (descending)", o: "Profunda brachii ← brachial", t: "Meets interosseous recurrent a." },
      { v: "Superior ulnar collateral a.", o: "Brachial a. (mid-arm)", t: "Meets posterior ulnar recurrent a. (behind medial epicondyle)" },
      { v: "Inferior ulnar collateral a.", o: "Brachial a. (above elbow)", t: "Meets anterior ulnar recurrent a." },
      { v: "Radial recurrent a.", o: "Radial a.", t: "Ascending partner of radial collateral" },
      { v: "Ant. + post. ulnar recurrent aa.", o: "Ulnar a.", t: "Ascending partners of the ulnar collaterals" },
      { v: "Interosseous recurrent a.", o: "Posterior interosseous ← common interosseous ← ulnar", t: "Ascending partner of middle collateral" }
    ],
    hierarchy: "Brachial → profunda brachii → radial + middle collateral aa. (descend laterally/posteriorly); brachial → sup. + inf. ulnar collateral aa. (descend medially). Radial/ulnar/interosseous send recurrent branches UP to meet them.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Brachial artery feeds radial + ulnar directly; small recurrent flows enrich the elbow network.", occluded: [], reversed: [], collateral: [] },
      { id: "ligation", label: "Ligate brachial a. distal to profunda brachii", desc: "Profunda brachii still fills → collaterals descend → anastomose with recurrents → flow in the recurrent branches REVERSES, refilling radial + ulnar arteries below the ligature.", occluded: ["brachial-distal"], reversed: ["radial-recur", "ant-ulnar-recur", "post-ulnar-recur", "inteross-recur"], collateral: ["profunda", "radial-collat", "middle-collat", "sup-ulnar-collat", "inf-ulnar-collat", "radial-recur", "ant-ulnar-recur", "post-ulnar-recur", "inteross-recur"], outcome: "Forearm + hand stay perfused. This is why surgeons ligate DISTAL to the profunda brachii origin — proximal ligation would also lose the collateral source." }
    ],
    clinical: [
      { t: "Supracondylar fracture", d: "Brachial artery injury here is acute — collaterals have no time to dilate → forearm ischaemia → Volkmann contracture. Pain on passive finger extension is the earliest alarm." },
      { t: "BP auscultation", d: "Stethoscope over the brachial artery medial to the biceps tendon in the cubital fossa." }
    ]
  },
  {
    id: "knee", name: "Genicular (knee) anastomosis", icon: "🦵",
    region: "Around the knee · femoral ↔ popliteal ↔ tibial bridge",
    intro: "A rich but functionally fragile web around the knee and patella linking the femoral, popliteal and upper tibial arteries.",
    contributors: [
      { v: "Descending genicular a.", o: "Femoral a. (in adductor canal)", t: "Medial knee, patellar network" },
      { v: "Descending br. of lateral circumflex femoral a.", o: "Profunda femoris", t: "Lateral knee, patellar network" },
      { v: "Superior medial + lateral genicular aa.", o: "Popliteal a.", t: "Femoral condyles, collateral ligaments" },
      { v: "Inferior medial + lateral genicular aa.", o: "Popliteal a.", t: "Tibial plateau, patellar ligament region" },
      { v: "Middle genicular a.", o: "Popliteal a.", t: "Cruciate ligaments + synovium (pierces oblique popliteal ligament)" },
      { v: "Anterior tibial recurrent a.", o: "Anterior tibial a.", t: "Ascends to lateral knee" },
      { v: "Circumflex fibular a.", o: "Posterior tibial a.", t: "Around fibular neck" }
    ],
    hierarchy: "Femoral → descending genicular ∥ profunda femoris → lat. circumflex femoral (descending br.) ∥ popliteal → 5 genicular branches ∥ anterior tibial → recurrent + circumflex fibular from below.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Popliteal artery is the main highway; genicular branches enrich the patellar network and joint.", occluded: [], reversed: [], collateral: [] },
      { id: "slow", label: "Gradual popliteal occlusion", desc: "With slow stenosis, descending genicular + lateral circumflex descending branch enlarge; flow re-enters via inferior geniculars and anterior tibial recurrent → distal popliteal/tibial vessels refill.", occluded: ["popliteal-mid"], reversed: ["inf-med-gen", "inf-lat-gen", "ant-tib-recur"], collateral: ["desc-genicular", "lat-circ-desc", "inf-med-gen", "inf-lat-gen", "ant-tib-recur"], outcome: "Limb may survive at rest — claudication is common because collaterals can't meet exercise demand." },
      { id: "acute", label: "Acute popliteal occlusion (embolus / dislocation)", desc: "No time for collateral dilatation. The genicular web is anatomically present but functionally insufficient — acute limb ischaemia (6 Ps) threatens the leg within hours.", occluded: ["popliteal-mid"], reversed: [], collateral: [], outcome: "SURGICAL EMERGENCY: embolectomy / repair. 'Anatomically anastomosed ≠ functionally collateralised.'" }
    ],
    clinical: [
      { t: "Knee dislocation", d: "Tethering at adductor hiatus + soleus arch makes the popliteal artery the classic victim. Check distal pulses / ABI even if the foot looks pink." },
      { t: "Popliteal aneurysm", d: "2nd commonest aneurysm site; often bilateral and associated with AAA — thrombosis or distal embolisation rather than rupture is the usual disaster." }
    ]
  },
  {
    id: "wrist", name: "Wrist & palmar arches", icon: "✋",
    region: "Hand · radial ↔ ulnar double-arch system",
    intro: "Two arterial arches (superficial + deep palmar) plus carpal networks give the hand a dual supply — the basis of the Allen test.",
    contributors: [
      { v: "Superficial palmar arch", o: "Mainly ULNAR a., completed by superficial palmar branch of radial", t: "Common palmar digital aa. → 3.5 medial digits; lies superficial to flexor tendons, deep to palmar aponeurosis" },
      { v: "Deep palmar arch", o: "Mainly RADIAL a. (after snuffbox + 1st interosseous space), completed by deep branch of ulnar", t: "Palmar metacarpal aa.; lies on metacarpal bases/interossei" },
      { v: "Dorsal + palmar carpal networks", o: "Dorsal/palmar carpal branches of radial + ulnar (+ interosseous aa.)", t: "Carpal bones & joints — vulnerable retrograde supply to scaphoid/lunate" }
    ],
    hierarchy: "Radial → deep arch (dominant) + dorsal carpal; ulnar → superficial arch (dominant) + palmar carpal. The arches anastomose with each other and via metacarpal/digital vessels.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Ulnar dominates the superficial arch; radial dominates the deep arch; both complete each other.", occluded: [], reversed: [], collateral: [] },
      { id: "ulnar-occl", label: "Ulnar artery occlusion (hypothenar hammer)", desc: "Radial → deep arch → communicating branches fill the superficial arch in REVERSE → digits usually stay perfused IF the arch is complete.", occluded: ["ulnar-distal"], reversed: ["sup-arch-lat"], collateral: ["radial-main", "deep-arch", "sup-arch-lat"], outcome: "Complete arch (~80%) → hand survives. Incomplete arch (~20%) → digital ischaemia. This is exactly what the Allen test screens for." },
      { id: "radial-occl", label: "Radial artery occlusion / post-harvest", desc: "Ulnar → superficial arch → palmar metacarpal communications refill the deep arch territory in reverse.", occluded: ["radial-distal"], reversed: ["deep-arch-med"], collateral: ["ulnar-main", "sup-arch-med", "deep-arch-med"], outcome: "Before radial cannulation or CABG harvest, do the Allen test: compress both arteries, patient clenches/opens fist, release ONE — palm should reperfuse within ~5–7 s." }
    ],
    clinical: [
      { t: "Allen test", d: "Persistent pallor >5–7 s after releasing one artery = incomplete arch or occluded artery → do NOT harvest/cannulate the other." },
      { t: "Hypothenar hammer syndrome", d: "Repetitive palm trauma (using palm as hammer) thromboses the ulnar artery at Guyon's canal — cold, painful ring/little fingers." },
      { t: "Scaphoid AVN", d: "Scaphoid supply is retrograde (distal → proximal); waist fractures starve the proximal pole. Same logic as lunate perilunate injuries." }
    ]
  },
  {
    id: "willis", name: "Cerebral arterial circle (of Willis)", icon: "🧠",
    region: "Brain base · carotid ↔ vertebrobasilar bridge",
    intro: "An anastomotic ring at the base of the brain joining both internal carotids to the vertebrobasilar system — collateral capacity varies wildly by segment.",
    contributors: [
      { v: "Anterior cerebral aa. (A1 segments)", o: "Internal carotid aa.", t: "Medial hemispheres — leg area; AComm links the two A1s" },
      { v: "Anterior communicating a.", o: "Between the two ACAs", t: "Commonest berry aneurysm site → bitemporal hemianopia (chiasm compression)" },
      { v: "Posterior communicating aa.", o: "ICA → PCA junction", t: "Carotid ↔ posterior bridge; PComm aneurysm → CN III palsy (down-and-out, blown pupil)" },
      { v: "Posterior cerebral aa. (P1 segments)", o: "Basilar tip", t: "Occipital lobe (vision), inferomedial temporal lobe" },
      { v: "Middle cerebral aa.", o: "ICA continuation — NOT part of the ring", t: "Lateral hemisphere: face/arm motor+sensory, language. Poor collateral → classic big stroke" }
    ],
    hierarchy: "Vertebral aa. → basilar → PCAs. ICAs → ACAs + MCAs. Ring = A1s + AComm + ICAs + PComms + P1s. MCA is a terminal branch, not a ring member.",
    scenarios: [
      { id: "normal", label: "Normal flow", desc: "Anterior circulation (ICA) and posterior (vertebrobasilar) run in parallel; the ring equalises pressure.", occluded: [], reversed: [], collateral: [] },
      { id: "rica", label: "Right ICA occlusion (neck)", desc: "Left ICA → left A1 → AComm → right A1 retrograde → right ACA. Basilar → right PComm → right ICA terminus retrograde → right MCA territory (if PComm patent).", occluded: ["rica"], reversed: ["a1-r", "pcomm-r"], collateral: ["a1-l", "acomm", "a1-r", "pcomm-r"], outcome: "Often silent if the ring is complete — but a 'fetal' PComm or hypoplastic A1 breaks the rescue. ~50% of people have an incomplete circle variant." },
      { id: "basilar", label: "Basilar occlusion", desc: "Carotids → PComms → PCAs retrograde. Usually insufficient for the brainstem perforators → catastrophic (locked-in syndrome / coma).", occluded: ["basilar"], reversed: ["pcomm-l", "pcomm-r"], collateral: ["pcomm-l", "pcomm-r", "p1-l", "p1-r"], outcome: "Ring collaterals rarely save the brainstem — basilar thrombosis is a top-tier emergency." },
      { id: "rmca", label: "Right MCA occlusion", desc: "The MCA is NOT part of the circle. Only leptomeningeal (pial) collaterals from ACA/PCA border zones help — usually inadequate.", occluded: ["mca-r"], reversed: [], collateral: [], outcome: "Contralateral face+arm weakness & sensory loss, aphasia (dominant) or neglect (non-dominant). The ring cannot rescue an MCA stroke." }
    ],
    clinical: [
      { t: "Berry aneurysms", d: "AComm (commonest — visual field cut), PComm (CN III palsy with pupil involvement), MCA bifurcation. Associations: ADPKD, Ehlers–Danlos, smoking, hypertension." },
      { t: "Subclavian steal", d: "Proximal subclavian stenosis → vertebral flow reverses to feed the arm → arm exercise triggers vertebrobasilar symptoms (dizziness, syncope)." }
    ]
  }
];

/* ============ 3 · CROSS-SECTIONS & DISSECTION ============ */
const CROSSSECTIONS = [
  {
    id: "arm", name: "Arm — mid-humerus", limb: "Upper limb", icon: "💪",
    intro: "Two osteofascial compartments split by medial + lateral intermuscular septa attached to the humerus.",
    compartments: [
      { id: "arm-ant", name: "Anterior (flexor) compartment", muscles: "Biceps brachii, brachialis, coracobrachialis (more proximal)", nerve: "Musculocutaneous n. (between biceps & brachialis)", vessels: "Brachial a. + median n. medially; basilic v. (superficial medial), cephalic v. (superficial lateral)", clinical: "Median n. crosses the brachial artery mid-arm (lateral → medial). Ulnar n. + superior ulnar collateral a. pierce the medial septum mid-arm to enter the posterior compartment." },
      { id: "arm-post", name: "Posterior (extensor) compartment", muscles: "Triceps brachii (long, lateral, medial heads)", nerve: "Radial n. (in radial groove, between lateral & medial heads, ON the bone)", vessels: "Profunda brachii a. accompanies radial n.", clinical: "Midshaft fracture → radial nerve palsy: wrist drop, triceps spared (branches arise proximal to the groove)." }
    ],
    planes: {
      axial: "The interactive slice above — humerus with septa, two compartments, neurovascular bundles.",
      sagittal: "A sagittal cut through the arm shows biceps/brachialis stacked anteriorly over the humerus, triceps posteriorly; the brachial neurovascular bundle rides the medial border of biceps in a fascial sheath, and the radial nerve spirals behind the bone.",
      coronal: "A coronal cut shows the medial intermuscular septum as a vertical sheet from humerus to deep fascia; ulnar nerve piercing it mid-arm; median nerve and brachial artery medial, musculocutaneous between the flexor muscles."
    }
  },
  {
    id: "forearm", name: "Forearm — proximal third", limb: "Upper limb", icon: "🦾",
    intro: "Radius + ulna joined by the interosseous membrane; flexor (anterior) and extensor (posterior) masses, plus the 'mobile wad'.",
    compartments: [
      { id: "fa-ant", name: "Anterior (flexor–pronator)", muscles: "Superficial: pronator teres, FCR, palmaris longus, FCU · Intermediate: FDS · Deep: FDP, FPL (+ pronator quadratus distally)", nerve: "Median n. (between PT heads, then between FDS & FDP); anterior interosseous n. on the membrane; ulnar n. between FCU & FDP", vessels: "Ulnar a. with ulnar n.; anterior interosseous a. on membrane; radial a. under brachioradialis", clinical: "Volar compartment syndrome (supracondylar fracture) → Volkmann contracture of FDP/FPL. AIN palsy: weak pinch (OK sign) with NO sensory loss." },
      { id: "fa-post", name: "Posterior (extensor–supinator)", muscles: "Superficial: anconeus, ED, EDM, ECU · Deep: supinator, APL, EPB, EPL, EI", nerve: "Posterior interosseous n. (deep branch of radial) emerges from supinator", vessels: "Posterior interosseous a. between superficial & deep layers", clinical: "PIN compression at arcade of Frohse → finger drop, wrist extends with radial deviation (ECRL spared), no sensory loss." },
      { id: "fa-wad", name: "Mobile wad (lateral)", muscles: "Brachioradialis, ECRL, ECRB", nerve: "Radial n. superficial branch runs under brachioradialis; deep branch dives through supinator", vessels: "Radial a. deep to brachioradialis", clinical: "Wartenberg syndrome: superficial radial sensory n. compressed where it exits between BR & ECRL — dorsoradial hand numbness/tingling." }
    ],
    planes: {
      axial: "Interactive slice: two bones + interosseous membrane, three muscle groups, named nerves and vessels.",
      sagittal: "Sagittal view stacks the three flexor layers (superficial/intermediate/deep) like pages; the median nerve slides between FDS and FDP; FPL hugs the radius, FDP the ulna.",
      coronal: "Coronal view shows radius lateral, ulna medial, the interosseous membrane as a taut sheet carrying the anterior interosseous vessels + nerve; force transmission from hand runs radius → membrane → ulna."
    }
  },
  {
    id: "thigh", name: "Thigh — mid-third", limb: "Lower limb", icon: "🦵",
    intro: "Three compartments around the femur: anterior (extensor), medial (adductor), posterior (flexor).",
    compartments: [
      { id: "th-ant", name: "Anterior (extensor)", muscles: "Quadriceps: rectus femoris, vastus lateralis/medialis/intermedius; sartorius crosses superficially", nerve: "Femoral n. branches to each head; nerve to vastus medialis rides the adductor canal", vessels: "Femoral a. + v. in adductor (subsartorial/Hunter's) canal deep to sartorius, between VM & adductors; profunda femoris + perforators deep", clinical: "Adductor canal contents: femoral a., femoral v., saphenous n., nerve to vastus medialis. Canal ends at adductor hiatus → popliteal vessels." },
      { id: "th-med", name: "Medial (adductor)", muscles: "Adductor longus, brevis, magnus; gracilis; obturator externus", nerve: "Obturator n. (anterior + posterior divisions around adductor brevis)", vessels: "Obturator a.; medial circumflex femoral a. (dominant supply to femoral head!)", clinical: "Adductor magnus = dual innervation (obturator + tibial part of sciatic for hamstring part). Femoral neck fracture → medial circumflex femoral a. torn → AVN of head." },
      { id: "th-post", name: "Posterior (flexor)", muscles: "Biceps femoris (long + short heads), semitendinosus, semimembranosus, hamstring part of adductor magnus", nerve: "Sciatic n. (tibial + common fibular divisions in one sheath); short head of biceps = only common-fibular-innervated hamstring", vessels: "Perforating branches of profunda femoris; inferior gluteal a. proximally", clinical: "Posterior hip dislocation → sciatic n. injury (common fibular division more vulnerable). Femoral shaft fracture can lose 1–1.5 L into the thigh." }
    ],
    planes: {
      axial: "Interactive slice: femur centre, three fascial compartments, adductor canal bundle, sciatic nerve posteriorly.",
      sagittal: "Sagittal view: rectus femoris anterior over vastus intermedius on the femur; hamstrings posterior; the femoral vessels track medially under sartorius toward the hiatus.",
      coronal: "Coronal view: vastus lateralis lateral, adductor mass medial, femur between; perforating arteries pierce the linea aspera to reach the posterior compartment."
    }
  },
  {
    id: "leg", name: "Leg — mid-third", limb: "Lower limb", icon: "🦿",
    intro: "FOUR compartments: anterior, lateral, superficial posterior, deep posterior — the classic compartment-syndrome map.",
    compartments: [
      { id: "lg-ant", name: "Anterior", muscles: "Tibialis anterior, EHL, EDL, fibularis tertius", nerve: "Deep fibular n.", vessels: "Anterior tibial a.", clinical: "MOST common compartment syndrome site (tibial shaft fracture). Deep fibular palsy → foot drop + numbness of FIRST WEB SPACE only. Pain on passive toe flexion = early alarm." },
      { id: "lg-lat", name: "Lateral", muscles: "Fibularis longus + brevis", nerve: "Superficial fibular n.", vessels: "Perforating branches of fibular a.", clinical: "Eversion + dorsum-of-foot sensation. Superficial fibular n. pierces deep fascia ~10 cm above lateral malleolus." },
      { id: "lg-spost", name: "Superficial posterior", muscles: "Gastrocnemius, soleus, plantaris", nerve: "Tibial n. motor branches (proximal); sural n. is cutaneous", vessels: "Sural branches of popliteal a.", clinical: "Plantarflexion powerhouse; soleus = 'peripheral heart' venous pump. Achilles rupture → positive Thompson (squeeze) test." },
      { id: "lg-dpost", name: "Deep posterior", muscles: "Tibialis posterior, FDL, FHL (+ popliteus proximally)", nerve: "Tibial n.", vessels: "Posterior tibial a. + fibular (peroneal) a.", clinical: "Tom, Dick ANd Harry behind medial malleolus: Tibialis posterior, flexor Digitorum, posterior tibial Artery, tibial Nerve, flexor Hallucis. Tarsal tunnel compresses the tibial n. here." }
    ],
    planes: {
      axial: "Interactive slice: tibia + fibula + interosseous membrane, four compartments with their nerves & arteries.",
      sagittal: "Sagittal view: gastroc/soleus posterior, tibialis anterior hugging the tibia's lateral surface; the anterior tibial vessels + deep fibular nerve descend on the interosseous membrane.",
      coronal: "Coronal view: fibula lateral with fibularis muscles, tibia medial (subcutaneous border!); fibular artery runs close to the fibula — why fibular fractures can bleed into the deep posterior compartment."
    }
  }
];

/* Dissection: anterior shoulder/axilla/arm — granular structure toggles */
const DISSECTION_LAYERS = [
  { id: 1, name: "Skin" },
  { id: 2, name: "Superficial fascia" },
  { id: 3, name: "Deep fascia" },
  { id: 4, name: "Superficial muscles" },
  { id: 5, name: "Deep muscles & walls" },
  { id: 6, name: "Neurovascular bundle" },
  { id: 7, name: "Lymphatics" }
];
const DISSECTION_STRUCTURES = [
  { id: "skin", name: "Skin", layer: 1, color: "#d9b38c", brief: "Thin, hair-bearing, rich in apocrine sweat glands.", relations: "Attached loosely to superficial fascia; forms the axillary folds.", clinical: "Hidradenitis suppurativa loves the axilla's apocrine glands." },
  { id: "cephalic", name: "Cephalic vein", layer: 2, color: "#60a5fa", brief: "Superficial vein of the lateral arm.", relations: "Runs in the deltopectoral groove, pierces clavipectoral fascia → axillary vein.", clinical: "Cutdown/pacemaker lead access; visible even in shock (deltopectoral groove)." },
  { id: "basilic", name: "Basilic vein", layer: 2, color: "#60a5fa", brief: "Superficial vein of the medial arm.", relations: "Pierces brachial fascia mid-arm → joins brachial veins → axillary vein at lower border of teres major.", clinical: "PICC line route; medial cubital origin is a venepuncture alternative." },
  { id: "mcv", name: "Median cubital vein + roof nerves", layer: 2, color: "#60a5fa", brief: "Cephalic↔basilic bridge in the cubital roof.", relations: "Overlies bicipital aponeurosis; medial/lateral cutaneous nn. of forearm nearby.", clinical: "Venepuncture star. Hit the medial cutaneous n. of forearm → electric shock down the medial forearm." },
  { id: "cutn", name: "Cutaneous nerves (arm)", layer: 2, color: "#fbbf24", brief: "Supraclavicular (C3–4), intercostobrachial (T2), medial cutaneous of arm (T1).", relations: "Fan across the shoulder and medial arm in superficial fascia.", clinical: "Intercostobrachial sacrificed in axillary clearance → medial arm numbness." },
  { id: "clavipectoral", name: "Clavipectoral fascia", layer: 3, color: "#8fa3c0", brief: "Deep fascial sheet enclosing subclavius & pectoralis minor.", relations: "Pierced by: cephalic vein, thoraco-acromial a., lateral pectoral n., lymphatics. Pulls axillary fascia up (suspensory ligament) → axillary hollow.", clinical: "Barrier to spread of infection/breast cancer into the axilla — until pierced." },
  { id: "brachial-fascia", name: "Brachial & axillary fascia", layer: 3, color: "#8fa3c0", brief: "Deep fascia sleeve of the arm.", relations: "Sends medial + lateral intermuscular septa to humerus → two arm compartments.", clinical: "Inelastic sleeve = why arm swelling → compartment syndrome." },
  { id: "pecmajor", name: "Pectoralis major", layer: 4, color: "#e0705f", brief: "Clavicular + sternocostal heads → lateral lip of intertubercular groove.", relations: "Forms anterior axillary fold; covers the bundle. Nerves: lateral + medial pectoral.", clinical: "Torn in bench-press rupture — fold asymmetry, bruising into arm." },
  { id: "deltoid", name: "Deltoid", layer: 4, color: "#e0705f", brief: "Anterior (flex/med-rotate), middle (abduct), posterior (extend/lat-rotate).", relations: "Axillary n. + post. circumflex humeral a. wrap its deep face around the surgical neck.", clinical: "Regimental badge patch = its lower border skin (axillary sensory)." },
  { id: "pecminor", name: "Pectoralis minor", layer: 5, color: "#c9584a", brief: "Ribs 3–5 → coracoid process.", relations: "THE landmark dividing axillary artery into 3 parts. Medial pectoral n. pierces it.", clinical: "Tight pec minor compresses the neurovascular bundle (pectoralis minor syndrome)." },
  { id: "subclavius", name: "Subclavius", layer: 5, color: "#c9584a", brief: "1st rib → clavicle groove.", relations: "Enclosed by clavipectoral fascia; nerve to subclavius (C5–6).", clinical: "Cushions the subclavian vessels against clavicle fracture." },
  { id: "coracobrachialis", name: "Coracobrachialis", layer: 5, color: "#c9584a", brief: "Coracoid → medial humerus shaft.", relations: "PIERCED by musculocutaneous n.; forms lateral wall with biceps short head.", clinical: "Its piercing is the landmark for blocking the musculocutaneous nerve." },
  { id: "biceps", name: "Biceps brachii", layer: 5, color: "#c9584a", brief: "Long head (supraglenoid tubercle) + short head (coracoid) → radial tuberosity.", relations: "Musculocutaneous n. runs deep to it, on brachialis.", clinical: "Strongest supinator — test supination with elbow FLEXED to isolate it." },
  { id: "brachialis", name: "Brachialis", layer: 5, color: "#c9584a", brief: "Distal anterior humerus → ulnar tuberosity.", relations: "Floor of cubital fossa; musculocutaneous (+ small radial twig).", clinical: "Workhorse of elbow flexion in any forearm position." },
  { id: "serratus", name: "Serratus anterior (medial wall)", layer: 5, color: "#c9584a", brief: "Ribs 1–8 → medial scapular border.", relations: "Long thoracic n. runs ON its surface — the exposed nerve of the axilla.", clinical: "Winged scapula after mastectomy/stab wounds; can't abduct above horizontal." },
  { id: "postwall", name: "Posterior wall muscles", layer: 5, color: "#c9584a", brief: "Subscapularis, teres major, latissimus dorsi over the scapula.", relations: "Form the posterior axillary fold; subscapularis is the only cuff muscle on the anterior scapula.", clinical: "Latissimus (thoracodorsal n.) weak after axillary clearance — weak cough/climb." },
  { id: "ax-art", name: "Axillary artery (3 parts) + branches", layer: 6, color: "#f87171", brief: "1st rib → lower border teres major; 1-2-3 branches per part.", relations: "Cords named around part 2; vein medial; branches pierce fascia.", clinical: "Compress against humerus (abducted arm) for distal bleeding; 3rd part is the surgical ligation landmark." },
  { id: "ax-vein", name: "Axillary vein", layer: 6, color: "#60a5fa", brief: "Basilic + brachial veins → subclavian at 1st rib.", relations: "Medial/anterior to artery; receives cephalic via deltopectoral triangle.", clinical: "Axillary vein thrombosis = Paget–Schroetter (effort thrombosis in throwers)." },
  { id: "cords", name: "Cords of brachial plexus", layer: 6, color: "#fbbf24", brief: "Lateral, posterior, medial — named by relation to artery part 2.", relations: "Lateral → musculocutaneous + median lateral root; medial → ulnar + median medial root; posterior → axillary + radial.", clinical: "Infraclavicular block targets the cords around the artery." },
  { id: "terminal-n", name: "Terminal nerves into the arm", layer: 6, color: "#fbbf24", brief: "Musculocutaneous (pierces CB), median (with artery), ulnar (medial), radial (posterior).", relations: "Median crosses brachial a. lateral→medial; ulnar pierces medial septum mid-arm.", clinical: "Axillary block misses musculocutaneous — it already left the sheath." },
  { id: "long-thoracic", name: "Long thoracic nerve", layer: 6, color: "#fbbf24", brief: "C5–C7 roots → serratus anterior.", relations: "Vertical on the medial wall, superficial on serratus — no protective sheath.", clinical: "'Nerve of Bell' — injury = winged scapula. At risk: mastectomy, chest tube, stab." },
  { id: "nodes", name: "Axillary lymph nodes (5 groups)", layer: 7, color: "#a3e635", brief: "Pectoral, subscapular, humeral → central → apical.", relations: "Pectoral: lower border pec minor along lateral thoracic vessels; apical at apex.", clinical: "Breast sentinel node biopsy; level I/II/III defined relative to pec minor." }
];

g.DATA = g.DATA || {};
Object.assign(g.DATA, { SPACES, ANASTOMOSES, CROSSSECTIONS, DISSECTION_LAYERS, DISSECTION_STRUCTURES });
})(typeof window !== "undefined" ? window : globalThis);
