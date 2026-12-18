/* AnatomyLab · data-clin.js — clinical cards, landmarks, embryology, vascular injury, pearls */
(function (g) {
"use strict";

/* ============ 5 · CLINICAL CORRELATIONS ============ */
const CLINICAL = [
  { id: "surgical-neck", cat: "Fracture", region: "Shoulder", title: "Surgical neck of humerus fracture", anatomy: "Axillary nerve + posterior circumflex humeral artery wrap the neck through the quadrangular space.", presentation: "Older osteoporotic fall; flattened deltoid contour, loss of abduction 15–90°, regimental-badge numbness.", pearl: "Document badge-area sensation BEFORE reduction/manipulation. Related: anterior dislocation hits the same nerve.", tags: ["spaces", "lesions"] },
  { id: "midshaft", cat: "Fracture", region: "Arm", title: "Midshaft humeral fracture", anatomy: "Radial nerve + profunda brachii in the spiral groove, directly on bone.", presentation: "Wrist drop + finger drop; triceps spared (branches proximal); first web space numb. Holstein–Lewis = distal-third spiral # with nerve entrapment.", pearl: "Most are neurapraxic → observe 3–6 months; EMG at ~6 weeks if no recovery.", tags: ["lesions", "dissect"] },
  { id: "supracondylar", cat: "Fracture", region: "Elbow", title: "Supracondylar humeral fracture (child)", anatomy: "Sharp proximal fragment threatens brachial artery + median nerve in the cubital fossa.", presentation: "FOOSH, elbow swollen, distal fragment displaced posteriorly (extension type ~95%). Pink pulseless hand or frank ischaemia.", pearl: "Earliest Volkmann alarm = PAIN ON PASSIVE FINGER EXTENSION, not pulse loss. Anterior interosseous (median) is the most common nerve injured — test OK sign.", tags: ["spaces", "vascular", "lesions"] },
  { id: "med-epicondyle", cat: "Fracture", region: "Elbow", title: "Medial epicondyle fracture", anatomy: "Ulnar nerve runs directly behind the medial epicondyle (cubital tunnel).", presentation: "Clawing of ring/little, Froment sign, medial 1.5-digit numbness; common in adolescent throwers/avulsion.", pearl: "Ulnar paradox: elbow-level lesion claws LESS than wrist-level (FDP also out).", tags: ["lesions"] },
  { id: "hamate", cat: "Fracture", region: "Wrist", title: "Hook of hamate fracture", anatomy: "Hook forms the lateral wall of Guyon's canal — ulnar nerve + artery hug it.", presentation: "Racket/bat/golf handle impact; hypothenar pain, ulnar claw WITHOUT dorsal hand numbness.", pearl: "Missed on standard views — order carpal tunnel view or CT.", tags: ["lesions"] },
  { id: "scaphoid", cat: "Fracture", region: "Wrist", title: "Scaphoid fracture & AVN", anatomy: "Retrograde blood supply: dorsal carpal branch of radial enters distally → proximal pole depends on flow travelling backwards.", presentation: "FOOSH; anatomical snuffbox tenderness; initial X-ray often negative.", pearl: "Suspect clinically → thumb-spica cast + repeat imaging/MRI in 10–14 days. Proximal pole fractures risk AVN + nonunion.", tags: ["flow", "clinical"] },
  { id: "lunate", cat: "Dislocation", region: "Wrist", title: "Lunate / perilunate dislocation", anatomy: "Lunate dislocates volarly INTO the carpal tunnel → acute median compression.", presentation: "'Spilled teacup' on lateral X-ray; acute CTS symptoms after wrist trauma.", pearl: "Acute carpal tunnel = surgical decompression, not splinting. Also threatens the lunate's precarious supply (Kienböck).", tags: ["lesions", "clinical"] },
  { id: "colles", cat: "Fracture", region: "Wrist", title: "Colles fracture", anatomy: "Distal radius with DORSAL displacement/angulation; classic FOOSH in osteoporosis.", presentation: "'Dinner-fork' deformity; can stretch median nerve (acute CTS) and rupture EPL later.", pearl: "Smith = reverse (volar displacement, fall on flexed wrist). Barton = intra-articular with carpal subluxation.", tags: ["clinical"] },
  { id: "ant-dislocation", cat: "Dislocation", region: "Shoulder", title: "Anterior shoulder dislocation", anatomy: "Head exits anteroinferiorly (weakest capsule, no cuff support) → axillary nerve stretch; Hill–Sachs + Bankart lesions.", presentation: "Arm held slightly abducted & externally rotated; squared-off shoulder; badge numbness.", pearl: "Commonest major-joint dislocation. Test axillary nerve pre/post reduction; recurrent in young athletes (Bankart).", tags: ["spaces", "lesions"] },
  { id: "post-dislocation", cat: "Dislocation", region: "Shoulder", title: "Posterior shoulder dislocation", anatomy: "Head driven posteriorly by violent internal-rotation contraction.", presentation: "SEIZURES / ELECTROCUTION; arm locked in adduction + internal rotation; 'lightbulb sign' on AP film.", pearl: "The classic missed dislocation — looks normal on AP; get an axillary or scapular-Y view.", tags: ["clinical"] },
  { id: "hip-dislocation", cat: "Dislocation", region: "Hip", title: "Posterior hip dislocation", anatomy: "Sciatic nerve lies directly behind the joint (common fibular division most vulnerable).", presentation: "Dashboard injury: limb SHORT, ADDUCTED, INTERNALLY rotated; foot drop if sciatic hit.", pearl: "Reduce urgently (<6 h) to protect femoral-head supply (medial circumflex femoral a.) → AVN risk.", tags: ["clinical", "lesions"] },
  { id: "fibular-neck", cat: "Fracture", region: "Knee", title: "Fibular neck fracture", anatomy: "Common fibular nerve is subcutaneous as it winds around the neck.", presentation: "Foot drop + lost eversion + dorsum/first-web-space numbness.", pearl: "Also from tight casts & leg-crossing. L5 radiculopathy differs: inversion ALSO weak (tibialis posterior is tibial-innervated).", tags: ["spaces", "lesions"] },
  { id: "cts-card", cat: "Entrapment", region: "Wrist", title: "Carpal tunnel syndrome", anatomy: "Median nerve under flexor retinaculum with 9 tendons; palmar cutaneous branch passes OVER.", presentation: "Nocturnal tingling lateral 3.5 digits, flick sign, thenar wasting late; PALM SPARED.", pearl: "Phalen + Tinel + Durkan (compression — most sensitive). Causes: pregnancy, RA, hypothyroid, acromegaly, dialysis amyloid.", tags: ["lesions", "dissect"] },
  { id: "cubital-tunnel", cat: "Entrapment", region: "Elbow", title: "Cubital tunnel syndrome", anatomy: "Ulnar nerve behind medial epicondyle; elbow flexion stretches & narrows the tunnel.", presentation: "Ring/little tingling worse with elbow flexion (phone, driving); clawing late; Tinel at elbow.", pearl: "2nd commonest upper-limb entrapment. 'Funny bone' is the nerve against bone — no bone actually involved.", tags: ["lesions"] },
  { id: "saturday-night", cat: "Entrapment", region: "Arm", title: "Saturday night / honeymoon palsy", anatomy: "Radial nerve compressed in the spiral groove (arm draped over chair/partner).", presentation: "Wake with wrist drop; triceps spared; usually neurapraxia.", pearl: "Recovery weeks–months; splint wrist in extension to prevent contracture while waiting.", tags: ["lesions"] },
  { id: "qss", cat: "Entrapment", region: "Shoulder", title: "Quadrangular space syndrome", anatomy: "Axillary nerve + PCHA compressed by fibrous bands/hypertrophied teres in the quadrangular space.", presentation: "Overhead athlete; vague posterior shoulder pain, deltoid weakness, badge paraesthesia.", pearl: "Diagnosis of exclusion vs cuff pathology; MRI may show teres minor atrophy + quadrilateral space fat changes.", tags: ["spaces", "lesions"] },
  { id: "pronator-synd", cat: "Entrapment", region: "Forearm", title: "Pronator teres syndrome", anatomy: "Median nerve between PT heads — PROXIMAL to palmar cutaneous branch.", presentation: "Aching proximal volar forearm, lateral-hand numbness INCLUDING palm, worse with resisted pronation; NO nocturnal pattern.", pearl: "Palm numb + no night symptoms = pronator syndrome, not CTS. EMG often normal — clinical diagnosis.", tags: ["lesions"] },
  { id: "ain-synd", cat: "Entrapment", region: "Forearm", title: "Anterior interosseous syndrome", anatomy: "AIN (motor branch of median) on the interosseous membrane → FPL, lateral FDP, PQ.", presentation: "Can't make an OK sign — pinch collapses into a flat pad-to-pad grip (FPL + index FDP out). NO sensory loss.", pearl: "Pure motor. Neuralgic amyotrophy (Parsonage–Turner) is a classic cause after viral illness/vaccination.", tags: ["lesions", "dissect"] },
  { id: "pin-synd", cat: "Entrapment", region: "Elbow", title: "PIN syndrome (arcade of Frohse)", anatomy: "Deep radial branch through supinator's fibrous arch.", presentation: "Finger drop, wrist extends with RADIAL deviation (ECRL spared), NO sensory loss.", pearl: "Radial head fracture/dislocation or rheumatoid synovitis. Don't call it 'wrist drop' — wrist still extends.", tags: ["lesions"] },
  { id: "volkmann", cat: "Compartment", region: "Forearm", title: "Volkmann ischaemic contracture", anatomy: "Brachial artery injury (supracondylar #) → deep flexor compartment (FDP/FPL) infarcts → fibrotic shortening.", presentation: "Pain on passive extension → pallor → pulselessness (late); fixed elbow/wrist/finger flexion contracture if missed.", pearl: "End-stage of untreated forearm compartment syndrome. Earliest sign: pain on passive finger extension. Fasciotomy beats waiting for pulse loss.", tags: ["vascular", "dissect"] },
  { id: "leg-cs", cat: "Compartment", region: "Leg", title: "Anterior leg compartment syndrome", anatomy: "Tibial shaft fracture bleeds into the tight anterior compartment; deep fibular n. + anterior tibial a. inside.", presentation: "Pain out of proportion, tense 'wooden' compartment, pain on passive toe flexion, first-web-space numbness; pulses usually PRESENT.", pearl: "Diagnosis is clinical + pressures (ΔP = diastolic − compartment < 30 mmHg). Emergent 4-compartment fasciotomy. Pulselessness is a LATE, ominous sign.", tags: ["vascular", "dissect"] },
  { id: "cs-general", cat: "Compartment", region: "General", title: "Compartment syndrome — the rules", anatomy: "Fascia is inelastic: bleeding/oedema ↑ pressure → venous outflow collapses first → perfusion pressure falls while systolic pressure persists.", presentation: "6 Ps: Pain (out of proportion, on passive stretch — earliest), Paraesthesia, Pallor, Paralysis, Pulselessness, Poikilothermia (last four = late).", pearl: "Pulses persist because compartment pressure exceeds CAPILLARY perfusion long before systolic pressure. Never wait for pulselessness.", tags: ["vascular"] },
  { id: "winged-card", cat: "Nerve injury", region: "Scapula", title: "Winged scapula", anatomy: "Long thoracic n. (C5–7) on serratus anterior, medial axillary wall.", presentation: "Medial border lifts on wall-push; can't abduct above 90°; post-mastectomy or stab.", pearl: "Lateral winging = spinal accessory n. (trapezius) — posterior triangle lymph-node biopsy territory.", tags: ["lesions", "spaces"] },
  { id: "snuffbox", cat: "Landmark", region: "Wrist", title: "Anatomical snuffbox", anatomy: "Lateral: APL + EPB; medial: EPL; floor: scaphoid + trapezium; contents: radial artery; roof: cephalic vein origin + superficial radial n.", presentation: "Snuffbox tenderness after FOOSH = scaphoid fracture until proven otherwise.", pearl: "Radial pulse here; Finkelstein test (thumb-in-fist ulnar deviation) for de Quervain's tenosynovitis of APL/EPB sheath.", tags: ["clinical", "flow"] },
  { id: "rotator-cuff", cat: "Syndrome", region: "Shoulder", title: "Rotator cuff tears", anatomy: "SITS: Supraspinatus (abduct 0–15°), Infraspinatus (lat rotate), Teres minor (lat rotate), Subscapularis (med rotate). Supraspinatus tendon under acromion = impingement zone.", presentation: "Painful arc 60–120°; empty-can (Jobe) test weak/painful; night pain lying on shoulder.", pearl: "Supraspinatus = most torn (hypovascular 'critical zone'). Drop-arm test = full tear. Subscapularis: lift-off/belly-press test.", tags: ["clinical"] },
  { id: "venepuncture", cat: "Procedure", region: "Elbow", title: "Venepuncture at the cubital fossa", anatomy: "Median cubital vein over bicipital aponeurosis, which shields brachial artery + median nerve.", presentation: "M-pattern veins; median cubital is fixed, large, superficial.", pearl: "Complications: arterial puncture (pulsatile bright red), medial cutaneous n. of forearm injury (electric pain), haematoma → compartment syndrome (rare).", tags: ["spaces", "clinical"] },
  { id: "plexus-blocks", cat: "Procedure", region: "Plexus", title: "Brachial plexus blocks — level by risk", anatomy: "Interscalene (roots/trunks, C5–7 best for shoulder) · Supraclavicular (trunks/divisions — 'spinal of the arm') · Infraclavicular (cords) · Axillary (branches).", presentation: "Interscalene: phrenic palsy ~100% (avoid severe COPD), Horner, recurrent laryngeal. Supraclavicular: pneumothorax. Axillary: misses musculocutaneous.", pearl: "Match block to surgery level: shoulder → interscalene; hand → axillary/infraclavicular; always spare the phrenic in one-lung patients.", tags: ["nerves", "clinical"] },
  { id: "femoral-triangle", cat: "Landmark", region: "Groin", title: "Femoral triangle & catheterisation", anatomy: "Borders: inguinal ligament, sartorius, adductor longus; floor: iliopsoas + pectineus. Lateral→medial: NAVEL (Nerve, Artery, Vein, Empty space, Lymphatics).", presentation: "Femoral vein puncture: 1 cm MEDIAL to arterial pulse, below inguinal ligament.", pearl: "Femoral hernia goes through the 'E' (femoral canal) — below & lateral to pubic tubercle (inguinal hernia: above & medial).", tags: ["clinical", "vascular"] },
  { id: "allen", cat: "Procedure", region: "Hand", title: "Allen test", anatomy: "Tests completeness of superficial + deep palmar arches (ulnar ↔ radial).", presentation: "Compress both arteries → clench/open fist (pallor) → release ONE: colour should return <5–7 s.", pearl: "Do before radial artery cannulation/harvest. Persistent pallor = incomplete arch → don't take the radial.", tags: ["flow", "clinical"] },
  { id: "subclavian-line", cat: "Procedure", region: "Neck", title: "Subclavian & IJ central lines", anatomy: "Subclavian vein: anterior to anterior scalene (artery + plexus behind it), over 1st rib, under clavicle. IJ: in SCM triangle apex, lateral to carotid.", presentation: "Subclavian: infraclavicular approach aiming at sternal notch; risk pneumothorax (dome of pleura). IJ: ultrasound-guided, carotid puncture risk.", pearl: "Structures piercing clavipectoral fascia matter for deltopectoral cutdown: cephalic vein is the backup access.", tags: ["clinical", "dissect"] }
];

/* ============ SURFACE LANDMARKS (shared body map) ============ */
const PULSE_POINTS = [
  { id: "temporal", x: 128, y: 38, name: "Superficial temporal", where: "Just anterior to the tragus, above the zygomatic arch", against: "Temporal bone", note: "Scalp bleeding; also giant-cell arteritis tenderness." },
  { id: "facial", x: 118, y: 66, name: "Facial", where: "At the anteroinferior border of masseter on the mandible", against: "Mandible", note: "Facial laceration bleeding." },
  { id: "carotid", x: 140, y: 88, name: "Common carotid", where: "Medial to SCM at C6 (Chassaignac's tubercle)", against: "Carotid tubercle of C6", note: "Last-resort control; NEVER both sides; avoid in elderly (plaque embolisation)." },
  { id: "subclavian", x: 112, y: 104, name: "Subclavian", where: "Supraclavicular fossa, mid-clavicle", against: "1st rib", note: "Press down-and-back; shoulder girdle bleeding." },
  { id: "axillary", x: 92, y: 128, name: "Axillary", where: "Lateral axillary wall, arm abducted", against: "Humerus", note: "Distal upper-limb haemorrhage." },
  { id: "brachial", x: 84, y: 176, name: "Brachial", where: "Medial arm, medial to biceps tendon; at elbow just medial to tendon in cubital fossa", against: "Humerus", note: "BP auscultation point; forearm bleeding control." },
  { id: "radial", x: 68, y: 238, name: "Radial", where: "Lateral wrist, lateral to FCR tendon", against: "Distal radius", note: "Routine pulse; Allen test partner." },
  { id: "ulnar", x: 82, y: 240, name: "Ulnar", where: "Medial wrist, lateral to FCU tendon (at pisiform)", against: "Flexor retinaculum/pisiform", note: "Allen test partner." },
  { id: "femoral", x: 128, y: 296, name: "Femoral", where: "MID-INGUINAL point (ASIS↔pubic symphysis midpoint)", against: "Femoral head / superior pubic ramus", note: "Groin/thigh catastrophic bleeding; catheterisation landmark (vein medial)." },
  { id: "popliteal", x: 172, y: 420, name: "Popliteal (posterior)", where: "Deep in popliteal fossa, knee flexed ~30°", against: "Popliteal surface of femur/tibia", note: "Deepest pulse — aneurysm screening." },
  { id: "post-tibial", x: 168, y: 560, name: "Posterior tibial (posterior-medial)", where: "Between medial malleolus & Achilles tendon", against: "Tibia/calcaneus", note: "Tom-Dick-ANd-Harry order behind medial malleolus." },
  { id: "dorsalis-pedis", x: 132, y: 588, name: "Dorsalis pedis", where: "Dorsum of foot, lateral to EHL tendon", against: "Navicular/cuneiforms", note: "Absent congenitally in ~2–3%; check both foot pulses in PAD." }
];
const PROCEDURES = [
  { id: "median-cubital-p", x: 84, y: 172, name: "Median cubital vein — venepuncture", where: "Cubital fossa roof, over bicipital aponeurosis", note: "Aponeurosis protects brachial a. + median n. Anchor vein, bevel up, ≤30°." },
  { id: "cephalic-p", x: 96, y: 118, name: "Cephalic vein — deltopectoral cutdown", where: "Deltopectoral groove → pierces clavipectoral fascia", note: "Pacemaker leads / venous cutdown when percutaneous access fails." },
  { id: "ij-p", x: 146, y: 84, name: "Internal jugular — central line", where: "Apex of triangle between sternal & clavicular heads of SCM, lateral to carotid", note: "Ultrasound-guided; Trendelenburg; risk: carotid puncture, pneumothorax (low)." },
  { id: "subclavian-p", x: 116, y: 106, name: "Subclavian vein — central line", where: "Infraclavicular, junction medial/middle thirds, aim at sternal notch", note: "Vein anterior to anterior scalene; pleural dome behind → pneumothorax risk." },
  { id: "femoral-p", x: 132, y: 298, name: "Femoral vein — central line / access", where: "1 cm medial to femoral pulse, below inguinal ligament (NAVEL)", note: "Quick access in arrest; higher infection/DVT risk than IJ/subclavian." },
  { id: "radial-p", x: 68, y: 236, name: "Radial artery — ABG / A-line", where: "Lateral wrist, lateral to FCR; Allen test first", note: "Modified Allen test before cannulation; wrist slightly extended over roll." },
  { id: "mcburney", x: 126, y: 322, name: "McBurney's point", where: "Junction lateral 1/3 & medial 2/3 of ASIS→umbilicus line (RIGHT)", note: "Maximal tenderness in appendicitis; gridiron/Lanz incision centre." },
  { id: "chest-drain", x: 100, y: 160, name: "Chest drain — safe triangle", where: "Borders: lateral pectoralis major, lateral latissimus dorsi, line above nipple (5th ICS), apex axilla", note: "Insert just ABOVE the rib (VAN runs in costal groove below); 4th–5th ICS anterior/mid-axillary." },
  { id: "lp-p", x: 150, y: 330, name: "Lumbar puncture (posterior)", where: "L3/4 or L4/5 — supracristal (Tuffier's) line joins iliac crests at L4", note: "Cord ends L1/2 in adults (L3 infants); layers: skin→supraspinous→interspinous→lig. flavum→epidural→dura→arachnoid→CSF." },
  { id: "suprapubic", x: 150, y: 352, name: "Suprapubic catheter", where: "2 cm above pubic symphysis, full bladder", note: "Full bladder lifts peritoneum; avoid prior lower-abdominal surgery (bowel adhesions)." }
];

/* ============ 6 · EMBRYOLOGY & CONGENITAL ANOMALIES ============ */
const EMBRYO = {
  limbTimeline: [
    { when: "Week 4 (~day 26–28)", title: "Limb buds appear", d: "Upper limb buds first (~day 26–27), lower ~2 days behind. Core: somatic LATERAL PLATE mesoderm (bones, connective tissue, vessels); muscle precursors migrate in from SOMITES (myotome). Ectoderm thickens at the tip → AER.", anomaly: "Amelia (no limb) / meromelia (partial) — thalidomide insult weeks 4–5." },
    { when: "Week 4–5", title: "AER drives proximo-distal growth", d: "Apical Ectodermal Ridge secretes FGF-8/4, keeping underlying mesenchyme proliferating (progress zone): shoulder → arm → hand sequence.", anomaly: "AER failure → truncations (phocomelia: hands on stumps)." },
    { when: "Week 5", title: "ZPA sets the thumb–pinky axis", d: "Zone of Polarising Activity (posterior mesenchyme) secretes Sonic Hedgehog (SHH) → antero-posterior patterning (digit identity).", anomaly: "Mirror-image ZPA/SHH duplication → POLYDACTYLY (usually postaxial, AD)." },
    { when: "Week 6", title: "Hand plates & chondrification", d: "Flattened hand/foot plates; digital rays condense; mesenchymal models chondrify (hyaline cartilage) — 'blastema' stage.", anomaly: "Failure of ray formation → split hand/foot (ectrodactyly), symbrachydactyly." },
    { when: "Week 7", title: "Apoptosis sculpts digits & rotation begins", d: "BMP-driven interdigital apoptosis frees the fingers; upper limb rotates 90° LATERALLY (thumb ends lateral, extensors posterior); lower limb rotates 90° MEDIALLY (big toe medial, extensors anterior).", anomaly: "Failed apoptosis → SYNDACTYLY (simple skin vs complex bony; Apert syndrome)." },
    { when: "Week 8", title: "Digits free; ossification begins", d: "Fingers/toes separated; primary ossification centres appear (week 7–12, diaphyses). Limb nerves spiral because of rotation — why lower-limb dermatomes spiral.", anomaly: "Rotation arrest → congenital torsion variants; check hip version." }
  ],
  ossification: [
    "Primary centres: diaphyses, week 7–12 (mostly prenatal). Clavicle = FIRST bone to ossify (week 5–6, intramembranous).",
    "Secondary centres: mostly POSTNATAL (epiphyses). Exceptions present AT BIRTH: distal femur (~36 wk), proximal tibia, sometimes proximal humerus — medico-legal maturity markers on neonatal X-ray.",
    "Growth plate (physis) between primary & secondary centres → Salter–Harris fractures in kids; weakest link is the hypertrophic zone."
  ],
  hematopoiesis: [
    { stage: "Yolk sac", span: "Weeks 3–8", d: "Primitive, nucleated RBCs; blood islands from mesoderm (vasculogenesis's sibling).", share: 90 },
    { stage: "Liver (± spleen, thymus, nodes)", span: "Week 6 → birth", d: "Liver is the dominant mid-gestation factory; spleen contributes mid-window; extramedullary haematopoiesis can REACTIVATE here in adults (myelofibrosis).", share: 70 },
    { stage: "Bone marrow", span: "Month 4–5 → life", d: "Takes over from ~month 5, dominant at birth. All bones until ~age 25, then axial skeleton + proximal humeri/femora (why adult biopsies use iliac crest).", share: 100 }
  ],
  archDerivatives: [
    ["1st arch", "Maxillary artery (terminal bit); nerve CN V2/V3; muscles of mastication"],
    ["2nd arch", "Stapedial + hyoid arteries (regress); CN VII; muscles of facial expression"],
    ["3rd arch", "Common carotid + proximal internal carotid; CN IX"],
    ["4th arch", "LEFT → aortic arch; RIGHT → proximal right subclavian; CN X (superior laryngeal)"],
    ["6th arch", "Pulmonary arteries + LEFT ductus arteriosus; CN X (recurrent laryngeal)"]
  ],
  archPearl: "Recurrent laryngeal nerves hook the 6th-arch derivatives: LEFT loops the ligamentum arteriosus (ductus), RIGHT loops the 4th-arch right subclavian (6th regressed on the right) — hence the asymmetry. An ABERRANT right subclavian (from distal arch) → NO right recurrent nerve ('non-recurrent') + dysphagia lusoria.",
  shunts: [
    ["Ductus venosus", "Umbilical vein → IVC (bypasses liver)", "Ligamentum venosum"],
    ["Foramen ovale", "RA → LA (bypasses lungs)", "Fossa ovalis"],
    ["Ductus arteriosus", "Pulmonary trunk → aorta (bypasses lungs)", "Ligamentum arteriosum"],
    ["Umbilical vein", "Placenta → fetus (oxygenated!)", "Ligamentum teres hepatis"],
    ["Umbilical arteries (2)", "Fetus → placenta (deoxygenated)", "Medial umbilical ligaments"]
  ],
  anomalies: [
    { id: "polydactyly", name: "Polydactyly", mech: "Extra ZPA activity / SHH misexpression → extra digital ray (usually postaxial).", facts: "Commonest congenital hand anomaly; often AD, isolated; syndromic forms (e.g., Ellis–van Creveld).", tag: "Limb patterning" },
    { id: "syndactyly", name: "Syndactyly", mech: "Failure of interdigital apoptosis (week 7).", facts: "Simple (skin) vs complex (bone); Apert syndrome (FGFR2) with craniosynostosis; surgical separation timed for growth.", tag: "Apoptosis" },
    { id: "radial-club", name: "Radial clubhand", mech: "Radial hypoplasia/aplasia → wrist deviates radially, thumb deficient.", facts: "Screen for TAR, Fanconi anaemia (CBC!), Holt–Oram (heart–hand, ASD), VACTERL.", tag: "Ray deficiency" },
    { id: "phocomelia", name: "Phocomelia / amelia", mech: "AER/progress-zone insult (thalidomide, weeks 4–5).", facts: "Hands attach near trunk; historical teratogen that reshaped drug regulation.", tag: "AER failure" },
    { id: "ddh", name: "Developmental dysplasia of hip", mech: "Shallow acetabulum + lax capsule → femoral head subluxates.", facts: "Female, breech, firstborn, oligohydramnios; Ortolani (relocate clunk) / Barlow (dislocate); US <4–6 mo, X-ray later; Pavlik harness.", tag: "Joint formation" },
    { id: "spina-bifida", name: "Spina bifida spectrum", mech: "Posterior neuropore fails to close (~day 25–27, week 4).", facts: "Occulta (tuft of hair, normal AFP) → meningocele → myelomeningocele (neural tissue in sac, ↑AFP, Chiari II). Folate periconceptionally prevents most.", tag: "Neurulation" },
    { id: "pda", name: "Patent ductus arteriosus", mech: "6th-arch ductus fails to close (functional closure ~24–48 h; O2 ↓ + PGE2 keeps it open).", facts: "Machine-like continuous murmur; prematurity, congenital rubella, high altitude. Indomethacin CLOSES; PGE1 KEEPS OPEN (duct-dependent lesions).", tag: "Fetal shunt" },
    { id: "asd-vsd", name: "ASD / VSD", mech: "Septation failures: ostium secundum ASD (commonest ASD) from excessive foramen-ovale resorption; membranous VSD commonest congenital heart defect.", facts: "ASD: fixed split S2. VSD: harsh holosystolic murmur, smaller defect = louder. Endocardial cushion defects ↔ Down syndrome.", tag: "Septation" },
    { id: "abr-subclavian", name: "Aberrant right subclavian", mech: "Right 4th arch regresses abnormally → right subclavian from DISTAL arch, courses behind oesophagus.", facts: "Dysphagia lusoria; NON-RECURRENT right laryngeal nerve (surgical hazard in thyroidectomy).", tag: "Arch remodelling" },
    { id: "avm", name: "AV malformation", mech: "Capillary plexus fails to differentiate between artery & vein → direct shunt.", facts: "Brain AVM: seizure/haemorrhage in young adults; high-flow shunt → high-output cardiac failure; bruit.", tag: "Vasculogenesis" }
  ],
  vasculo: "Vasculogenesis = de novo vessel formation from angioblasts (blood islands, yolk sac week 3). Angiogenesis = sprouting/remodelling of existing vessels (VEGF-driven). Arteries and veins initially parallel plexuses; the limb axis artery (axillary→brachial→interosseous) remodels — persistent median artery is a common variant (and a carpal-tunnel guest)."
};

/* ============ 8 · VASCULAR INJURY & BLEEDING ============ */
const VASCULAR = {
  cranial: [
    {
      id: "epidural", name: "Epidural haematoma", vessel: "Middle meningeal artery (← maxillary ← external carotid)",
      site: "PTERION — frontal + parietal + temporal + greater wing of sphenoid (thinnest skull)",
      shape: "BICONVEX (lens) — blood strips dura off skull but is stopped at SUTURES (dura anchored there); CAN cross midline.",
      story: "Blow to the temple → brief LOC → LUCID INTERVAL (minutes–hours, talking) → rapid deterioration as arterial blood expands → uncal herniation (blown pupil, CN III).",
      pearl: "CT: lens-shaped hyperdensity. Talk-and-die. Neurosurgical emergency — evacuate.", color: "#f87171"
    },
    {
      id: "subdural", name: "Subdural haematoma", vessel: "BRIDGING VEINS (cortex → dural sinuses)",
      site: "Torn by shear as brain moves within skull — atrophied brains stretch the veins",
      shape: "CRESCENT — follows the hemisphere, CROSSES sutures but NOT dural reflections (falx/tentorium) → doesn't cross midline.",
      story: "Elderly, alcoholics (atrophy), shaken baby (whiplash shear); slow venous ooze → weeks of headache/confusion ('chronic subdural' mimics dementia); acute in severe trauma.",
      pearl: "CT: crescent, may be hypodense if chronic. Bilateral chronic subdurals = the 'great imitator' in geriatrics.", color: "#60a5fa"
    },
    {
      id: "sah", name: "Subarachnoid haemorrhage", vessel: "BERRY ANEURYSM rupture (AComm commonest) or trauma",
      site: "Blood fills CSF spaces — sulci, cisterns, around the circle of Willis",
      shape: "SULCAL/CISTERNAL pattern — star-shaped basal cistern blood on CT; no mass shape.",
      story: "'Worst headache of my life' (thunderclap, seconds to peak), meningism, ± LOC. Associations: ADPKD, Ehlers–Danlos, smoking, HTN. PComm aneurysm warns with painful CN III palsy (pupil involved).",
      pearl: "CT within 6 h ≈ sensitive; if late/negative → LP for XANTHOCHROMIA (≥12 h). Nimodipine prevents vasospasm (days 3–10).", color: "#a78bfa"
    }
  ],
  compartmentStory: {
    title: "Compartment haematoma → Volkmann cascade",
    steps: [
      "Supracondylar fracture (or crush/reperfusion) injures brachial artery / bleeds into the volar forearm.",
      "Deep fascia won't stretch → compartment pressure rises; VENOUS outflow collapses first (lowest pressure).",
      "Capillary perfusion pressure (diastolic − compartment) falls below ~30 mmHg → muscle ischaemia while radial pulse persists.",
      "FDP & FPL (deepest, against bone/interosseous membrane) die first → pain on passive finger extension is the earliest sign.",
      "Necrotic muscle fibroses & shortens → Volkmann contracture: fixed flexed elbow/wrist/fingers, claw-like.",
      "Treatment: emergent fasciotomy (release ALL compartments) — never wait for pulselessness."
    ],
    pearl: "ΔP = diastolic BP − compartment pressure < 30 mmHg → fasciotomy. The 6 Ps arrive in order: pain & paraesthesia early; pallor, paralysis, pulselessness, poikilothermia LATE."
  },
  retroperitoneal: {
    title: "Retroperitoneal haemorrhage",
    d: "Ruptured AAA (infrarenal), pelvic fracture (presacral venous plexus), anticoagulated psoas bleed. The retroperitoneum is a loose but bounded space — litres hide before tamponade.",
    signs: ["Grey Turner sign — flank ecchymosis (blood tracks to flank)", "Cullen sign — periumbilical ecchymosis (falciform route)", "Psoas haematoma → femoral nerve palsy (weak knee extension, absent knee jerk, anterior thigh numbness) + hip held flexed", "Haemodynamic collapse with a 'soft' abdomen — FAST can miss retroperitoneal blood; CT is the test"],
    pearl: "Pelvic fracture bleeding is mostly VENOUS (plexus + cancellous bone) — binder + angioembolisation; 'pelvic packing' when arterial."
  },
  ischemia: [
    { id: "brachial-acute", name: "Acute brachial occlusion (supracondylar #)", d: "Elbow collaterals exist anatomically but can't dilate in minutes → forearm ischaemia → Volkmann. Pink pulseless hand needs urgent reduction ± exploration.", link: "elbow" },
    { id: "popliteal-acute", name: "Acute popliteal occlusion (knee dislocation)", d: "Tethered at hiatus & soleus arch; genicular web insufficient acutely → 6 Ps in the leg within hours. Reduce + assess artery (ABI/CTA) even if pulses 'feel okay'.", link: "knee" },
    { id: "ulnar-chronic", name: "Ulnar artery thrombosis (hypothenar hammer)", d: "Chronic → radial-dominant deep arch usually rescues digits IF complete. Allen test logic; incomplete arch → cold ulcerating ring/little fingers.", link: "wrist" },
    { id: "mca-stroke", name: "MCA occlusion", d: "Outside the circle of Willis — pial collaterals only. Contralateral face/arm > leg weakness, gaze deviation, aphasia/neglect. Thrombectomy window is the collateral clock.", link: "willis" }
  ]
};

/* ============ PEARLS (dashboard rotation) ============ */
const PEARLS = [
  "Cubital fossa lateral→medial: <b>TAN</b> — biceps Tendon, brachial Artery, median Nerve.",
  "Popliteal fossa shallow→deep: <b>NVA</b> — tibial Nerve, popliteal Vein, popliteal Artery (artery hugs bone).",
  "Axillary artery: <b>1-2-3</b> branches from parts 1-2-3. “Screw The Lawyer, Save A Patient.”",
  "Ulnar paradox: proximal lesion = <b>less</b> claw (FDP out); wrist lesion = <b>more</b> claw.",
  "CTS spares the <b>palm</b> — palmar cutaneous branch jumps over the retinaculum.",
  "Midshaft humerus # → wrist drop with <b>triceps spared</b>; axillary compression → triceps out too.",
  "Erb = waiter's tip, <b>grasp intact</b>. Klumpke = claw ± <b>Horner</b>.",
  "Froment sign = dead adductor pollicis; FPL flexes the thumb IP to cheat the pinch.",
  "Army over, Navy under: suprascapular <b>artery</b> over the ligament, <b>nerve</b> under (and trapped).",
  "Compartment syndrome: <b>pain on passive stretch</b> first; pulselessness is late. Never wait for it.",
  "Epidural = <b>lens</b>, middle meningeal a., lucid interval. Subdural = <b>crescent</b>, bridging veins.",
  "Scaphoid supply is <b>retrograde</b> — waist fractures starve the proximal pole.",
  "Allen test before you take a radial artery: colour back in <b>&lt;5–7 s</b>.",
  "MCA is <b>not</b> in the circle of Willis — that's why MCA strokes are big.",
  "Long thoracic rides <b>on</b> serratus — mastectomy's favourite victim. Winged scapula.",
  "L5 radic vs fibular palsy: <b>inversion</b> weak in L5 (tibialis posterior is tibial-nerved).",
  "Femoral triangle lateral→medial: <b>NAVEL</b>. Vein is medial to the pulse — that's your line.",
  "PIN palsy: finger drop, <b>no wrist drop</b> (ECRL lives), <b>no numbness</b>.",
  "Young Liver Synthesizes Blood: <b>Y</b>olk sac → <b>L</b>iver → <b>S</b>pleen → <b>B</b>one marrow.",
  "Left recurrent laryngeal hooks the <b>ductus</b> (6th arch); right hooks the <b>subclavian</b> (4th).",
  "Distal femur epiphysis ossifies <b>at birth</b> — the medico-legal maturity marker.",
  "LOAF = median hand muscles: lateral 2 <b>L</b>umbricals, <b>O</b>pponens, <b>A</b>PB, <b>F</b>PB.",
  "DAB & PAD: <b>D</b>orsal interossei <b>AB</b>duct, <b>P</b>almar <b>AD</b>duct — all ulnar.",
  "Benediction on <b>making a fist</b> = median; claw <b>at rest</b> = ulnar."
];

g.DATA = g.DATA || {};
Object.assign(g.DATA, { CLINICAL, PULSE_POINTS, PROCEDURES, EMBRYO, VASCULAR, PEARLS });
})(typeof window !== "undefined" ? window : globalThis);
