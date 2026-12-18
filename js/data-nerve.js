/* AnatomyLab · data-nerve.js — end-to-end nerve traces & lesion simulator data */
(function (g) {
"use strict";

/* Plexus segment ids used by the SVG + simulator:
   root-c5 root-c6 root-c7 root-c8 root-t1
   trunk-upper trunk-middle trunk-lower
   div-u-a div-u-p div-m-a div-m-p div-l-a div-l-p
   cord-lateral cord-posterior cord-medial
   br-mc br-median-lat br-median-med br-axillary br-radial br-ulnar
   br-suprascap br-longthoracic br-dorsalscap                                  */

const NERVES = [
  {
    id: "musculocutaneous", name: "Musculocutaneous", roots: "C5–C7", cord: "Lateral cord", color: "#fbbf24",
    path: ["root-c5", "root-c6", "root-c7", "trunk-upper", "trunk-middle", "div-u-a", "div-m-a", "cord-lateral", "br-mc"],
    course: [
      { where: "Axilla", d: "Leaves the lateral cord opposite the coracoid, lateral to the axillary artery." },
      { where: "Arm", d: "PIERCES coracobrachialis (its signature move), then descends between biceps and brachialis, supplying all three (BBC)." },
      { where: "Elbow", d: "Emerges lateral to the biceps tendon, piercing deep fascia." },
      { where: "Forearm", d: "Continues as the LATERAL CUTANEOUS NERVE OF FOREARM — skin of the lateral forearm to the wrist." }
    ],
    motor: ["Coracobrachialis (weak flexion/adduction)", "Biceps brachii (flexion + powerful supination)", "Brachialis (pure flexion, any position)"],
    sensory: ["Lateral forearm (ant. + post. surfaces)"],
    zones: ["n-lat-forearm"],
    lesions: ["Weak elbow flexion (brachioradialis compensates), weak supination, absent biceps jerk, lateral forearm numbness."],
    pearl: "The only nerve that pierces a muscle it supplies (coracobrachialis) — and the one an axillary block forgets."
  },
  {
    id: "axillary", name: "Axillary", roots: "C5–C6", cord: "Posterior cord", color: "#fbbf24",
    path: ["root-c5", "root-c6", "trunk-upper", "div-u-p", "cord-posterior", "br-axillary"],
    course: [
      { where: "Axilla", d: "Branches from the posterior cord behind the axillary artery (C5–C6)." },
      { where: "Quadrangular space", d: "Exits with the posterior circumflex humeral artery — teres minor above, teres major below, long triceps medially, surgical neck laterally." },
      { where: "Surgical neck", d: "Winds around the bone deep to deltoid — the danger zone for fractures/dislocations." },
      { where: "Deltoid", d: "Fans into anterior/posterior branches: deltoid + teres minor; ends as superior lateral cutaneous n. of arm ('regimental badge')." }
    ],
    motor: ["Deltoid (abduction 15–90°)", "Teres minor (lateral rotation)"],
    sensory: ["Regimental badge area — skin over lower deltoid"],
    zones: ["n-badge", "arm-ant-c5"],
    lesions: ["Surgical neck fracture / anterior dislocation: flat shoulder contour, can't abduct 15–90°, badge-area numbness."],
    pearl: "Test badge-area sensation after EVERY shoulder dislocation, before and after reduction."
  },
  {
    id: "radial", name: "Radial", roots: "C5–T1", cord: "Posterior cord", color: "#fbbf24",
    path: ["root-c5", "root-c6", "root-c7", "root-c8", "root-t1", "trunk-upper", "trunk-middle", "trunk-lower", "div-u-p", "div-m-p", "div-l-p", "cord-posterior", "br-radial"],
    course: [
      { where: "Axilla", d: "Terminal continuation of the posterior cord (all five roots), behind the axillary artery." },
      { where: "Triangular interval", d: "Exits with profunda brachii a. below teres major." },
      { where: "Radial groove", d: "Spirals ON the humerus between lateral & medial heads of triceps — midshaft fracture territory. Triceps branches already given off." },
      { where: "Lateral arm", d: "Pierces the lateral intermuscular septum → anterior compartment → front of lateral epicondyle." },
      { where: "Elbow split", d: "SUPERFICIAL branch (sensory, under brachioradialis → dorsolateral hand) + DEEP branch (motor) → through supinator (arcade of Frohse) → posterior interosseous n. (PIN)." }
    ],
    motor: ["Triceps + anconeus (elbow extension)", "Brachioradialis + ECRL (before the split)", "PIN: supinator, ECRB, ED, EDM, ECU, APL, EPB, EPL, EI — every extensor that matters"],
    sensory: ["Posterior arm + forearm", "Dorsolateral hand — anatomical snuffbox / first web space"],
    zones: ["n-post-arm", "n-post-forearm", "h-dor-rad"],
    lesions: ["Axilla (crutch): wrist drop + triceps weak. Groove (Saturday night / midshaft #): wrist drop, triceps SPARED. PIN: finger drop only, no sensory loss."],
    pearl: "Radial = extension of everything (elbow, wrist, fingers, thumb) + best grip synergy: wrist extension stabilises the flexors. Wrist drop ruins grip strength."
  },
  {
    id: "median", name: "Median", roots: "C5/6–T1", cord: "Lateral + medial roots", color: "#fbbf24",
    path: ["root-c5", "root-c6", "root-c7", "root-c8", "root-t1", "trunk-upper", "trunk-middle", "trunk-lower", "div-u-a", "div-m-a", "div-l-a", "cord-lateral", "cord-medial", "br-median-lat", "br-median-med"],
    course: [
      { where: "Axilla", d: "Lateral root (from lateral cord) + medial root (from medial cord) embrace the axillary artery like a fork." },
      { where: "Arm", d: "NO branches in the arm. Descends lateral to brachial a., crosses it mid-arm to lie medial." },
      { where: "Cubital fossa", d: "Medial to the brachial artery (TAN), then exits between the two heads of pronator teres." },
      { where: "Forearm", d: "Between FDS and FDP; supplies PT, FCR, PL, FDS; anterior interosseous branch (on the membrane) → FPL, lateral FDP, pronator quadratus." },
      { where: "Carpal tunnel", d: "Passes DEEP to flexor retinaculum with 9 tendons. Palmar cutaneous branch leaves BEFORE the tunnel (spared in CTS!)." },
      { where: "Hand", d: "Recurrent (motor) branch → thenar LOAF; palmar digital nn. → lateral 3.5 digits + their dorsal nail beds." }
    ],
    motor: ["Forearm: PT, FCR, PL, FDS + (AIN) FPL, lateral FDP, PQ — pronation & most flexion", "Hand LOAF: Lateral 2 lumbricals, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis"],
    sensory: ["Lateral palm (via palmar cutaneous br. — over the tunnel)", "Palmar lateral 3.5 digits + dorsal fingertips/nail beds of same"],
    zones: ["h-palm-lat", "h-pal-med-digits", "h-dor-med-tips", "n-lat-forearm"],
    lesions: ["Proximal (supracondylar): hand of benediction on making a fist + pronation weak. Carpal tunnel: thenar wasting (ape hand), nocturnal tingling, PALM SPARED."],
    pearl: "LOAF muscles + '3.5 lateral digits'. The palmar cutaneous branch jumps OVER the carpal tunnel — so CTS patients keep palm sensation."
  },
  {
    id: "ulnar", name: "Ulnar", roots: "C8–T1 (±C7)", cord: "Medial cord", color: "#fbbf24",
    path: ["root-c8", "root-t1", "trunk-lower", "div-l-a", "cord-medial", "br-ulnar"],
    course: [
      { where: "Axilla", d: "From the medial cord, medial to the axillary vein." },
      { where: "Arm", d: "Medial, then pierces the medial intermuscular septum mid-arm (with superior ulnar collateral a.) → posterior compartment." },
      { where: "Elbow", d: "Behind the MEDIAL EPICONDYLE through the cubital tunnel — the 'funny bone'. Fracture/entrapment site #1." },
      { where: "Forearm", d: "Between the two heads of FCU, then between FCU & FDP alongside the ulnar artery. Supplies FCU + medial half of FDP." },
      { where: "Wrist", d: "GUYON'S CANAL: superficial to flexor retinaculum, lateral to pisiform (handlebars, hook of hamate #). Dorsal cutaneous branch leaves ~5 cm BEFORE the wrist." },
      { where: "Hand", d: "Deep branch: hypothenar, ALL interossei (DAB/PAD), medial 2 lumbricals, adductor pollicis. Superficial branch: palmaris brevis + skin of medial 1.5 digits." }
    ],
    motor: ["FCU + medial FDP (ulnar wrist/finger flexion)", "Hypothenar: ADM, FDM brevis, ODM", "All 7 interossei (DAB = Dorsal ABduct, PAD = Palmar ADduct) + medial 2 lumbricals", "Adductor pollicis + palmaris brevis"],
    sensory: ["Medial 1.5 digits — palmar AND dorsal", "Medial palm + dorsomedial hand (cutaneous branches leave before Guyon)"],
    zones: ["h-palm-med", "h-pal-uln-digits", "h-dor-uln"],
    lesions: ["Elbow: claw hand (ring+little), Froment sign, Wartenberg sign, guttering. Wrist (Guyon): MORE clawing (ulnar paradox — FDP intact), dorsal sensation spared."],
    pearl: "Ulnar = fine hand choreography. 80% of hand intrinsics. Froment sign: patient pinches paper → thumb IP flexes (FPL compensates for dead adductor pollicis)."
  },
  {
    id: "long-thoracic", name: "Long thoracic", roots: "C5–C7 (roots)", cord: "Direct from roots", color: "#fbbf24",
    path: ["root-c5", "root-c6", "root-c7", "br-longthoracic"],
    course: [
      { where: "Neck", d: "Arises directly from C5–C7 ROOTS (before trunks) — pierces scalenus medius." },
      { where: "Axilla", d: "Descends on the SUPERFICIAL face of serratus anterior along the medial wall — exposed, no sheath." },
      { where: "Target", d: "Serratus anterior: protracts scapula + rotates glenoid upward for abduction above 90°." }
    ],
    motor: ["Serratus anterior (protraction + upward rotation of scapula)"],
    sensory: ["None — pure motor"],
    zones: [],
    lesions: ["Mastectomy / stab / chest tube → winged scapula (medial border lifts on wall-push), cannot abduct above horizontal."],
    pearl: "'C5, 6, 7 raise your arms to heaven' — and the nerve runs on TOP of its muscle, which is why surgeons see it (and sometimes cut it)."
  },
  {
    id: "suprascapular", name: "Suprascapular", roots: "C5–C6 (upper trunk)", cord: "From upper trunk", color: "#fbbf24",
    path: ["root-c5", "root-c6", "trunk-upper", "br-suprascap"],
    course: [
      { where: "Neck", d: "From the upper trunk; runs laterally deep to trapezius/omohyoid." },
      { where: "Suprascapular notch", d: "Passes UNDER the superior transverse scapular ligament (artery passes OVER — 'Army over, Navy under'). Notch entrapment site." },
      { where: "Fossae", d: "Supplies supraspinatus, then curves around the spinoglenoid notch → infraspinatus." }
    ],
    motor: ["Supraspinatus (initiates abduction 0–15°)", "Infraspinatus (lateral rotation)"],
    sensory: ["None cutaneous (articular branches to shoulder)"],
    zones: [],
    lesions: ["Volleyball/overhead athletes: spinoglenoid notch cyst → isolated infraspinatus wasting, weak lateral rotation."],
    pearl: "Army over Navy under: the suprascapular ARtery goes over the ligament, the NErve goes under — the nerve is the one that gets trapped."
  }
];

/* ============ 7 · LESION SIMULATOR ============ */
const LESIONS = [
  {
    id: "erb", name: "Erb's palsy", site: "trunk-upper", siteLabel: "Upper trunk (C5–C6) — Erb's point",
    mechanism: "Excessive increase in head–shoulder angle: fall onto the shoulder, motorcycle accident, or breech/shoulder-dystocia birth traction.",
    nerves: ["Suprascapular", "Nerve to subclavius", "Axillary", "Musculocutaneous", "Radial (partial: BR, supinator)"],
    motor: [
      ["Deltoid + supraspinatus", "Shoulder abduction lost → arm adducted"],
      ["Infraspinatus + teres minor", "Lateral rotation lost → arm medially rotated"],
      ["Biceps + brachialis", "Elbow flexion lost → elbow extended"],
      ["Biceps + supinator", "Supination lost → forearm pronated"],
      ["Wrist/finger flexors (C6 fibres)", "Wrist flexed ('waiter's tip')"]
    ],
    spared: "Hand grip INTACT (C8–T1 intrinsics + long flexors preserved) — the key contrast with Klumpke.",
    deformity: { id: "waiters-tip", name: "Waiter's tip position", desc: "Arm hangs adducted & medially rotated, elbow extended, forearm pronated, wrist flexed — like a waiter covertly waiting for a tip." },
    zones: ["arm-ant-c5", "arm-ant-c6", "arm-post-c5", "arm-post-c6", "n-badge", "n-lat-forearm"],
    signs: ["Absent biceps + brachioradialis jerks", "Moro reflex asymmetric (birth injury)", "Grasp reflex preserved"],
    pearl: "Erb = upper = 'Erb's point' where C5+C6 unite. Waiter's tip. Grasp preserved."
  },
  {
    id: "klumpke", name: "Klumpke's palsy", site: "trunk-lower", siteLabel: "Lower trunk (C8–T1)",
    mechanism: "Sudden UPWARD traction of the arm: grabbing a branch while falling, breech delivery with arm abducted overhead.",
    nerves: ["Ulnar", "Median (C8–T1 fibres → intrinsics + long flexors)", "Medial cutaneous nn. of arm/forearm"],
    motor: [
      ["All interossei + medial lumbricals", "Finger abduction/adduction lost"],
      ["Lateral lumbricals (median/T1)", "TRUE claw of ALL digits (lumbricals all dead)"],
      ["Thenar + hypothenar", "Intrinsic wasting, flat 'simian' hand"],
      ["Long flexors (C8)", "Weak grip"]
    ],
    spared: "Shoulder & elbow movement preserved (C5–C6 intact).",
    deformity: { id: "claw", name: "Total claw hand ± Horner syndrome", desc: "MCP hyperextension + IP flexion of all digits. If T1 root avulsed, sympathetic fibres to the head die too → ipsilateral ptosis, miosis, anhidrosis (Horner)." },
    zones: ["arm-ant-c8", "arm-ant-t1", "arm-post-c8", "arm-post-t1", "h-palm-med", "h-pal-uln-digits", "h-dor-uln"],
    signs: ["Horner syndrome if T1 avulsed (ptosis, miosis, anhidrosis)", "Froment sign", "Absent finger flexor jerk"],
    pearl: "Klumpke = 'claw + clutching a branch'. Lower trunk. Check the pupil — Horner means root avulsion (preganglionic, won't recover with grafting)."
  },
  {
    id: "post-cord", name: "Posterior cord lesion", site: "cord-posterior", siteLabel: "Posterior cord — crutch palsy",
    mechanism: "Improper crutch use (pressure in the axilla), 'Saturday night' compression high in the axilla, shoulder trauma.",
    nerves: ["Radial (ALL fibres)", "Axillary", "Upper/lower subscapular", "Thoracodorsal"],
    motor: [
      ["Triceps", "Elbow extension lost (unlike groove lesion!)"],
      ["All wrist/finger extensors", "Wrist drop + finger drop"],
      ["Deltoid + teres minor", "Abduction 15–90° lost, weak lateral rotation"],
      ["Latissimus dorsi", "Weak extension/adduction of arm (cough test)"]
    ],
    spared: "Median + ulnar function: flexion, grip, intrinsics intact.",
    deformity: { id: "wrist-drop", name: "Wrist drop + flat shoulder", desc: "Wrist and fingers hang flexed; deltoid wasting flattens the shoulder contour." },
    zones: ["n-post-arm", "n-post-forearm", "h-dor-rad", "n-badge"],
    signs: ["Absent triceps jerk (differentiates from radial groove lesion)", "Badge-area + dorsal hand numbness"],
    pearl: "Crutches in the armpit = posterior cord. Triceps + deltoid + wrist drop together. Fit crutches to the HANDS, not the axillae."
  },
  {
    id: "lat-cord", name: "Lateral cord lesion", site: "cord-lateral", siteLabel: "Lateral cord (C5–C7 anterior divisions)",
    mechanism: "Infraclavicular trauma, stretch injury, tumour at the cord level.",
    nerves: ["Musculocutaneous", "Lateral root of median (C5–C7 fibres)"],
    motor: [
      ["Coracobrachialis, biceps, brachialis", "Weak elbow flexion + supination"],
      ["PT, FCR, PL, FDS (median C6–7)", "Weak pronation + wrist/finger flexion (radial side)"]
    ],
    spared: "Ulnar nerve + medial-root median (intrinsics, long flexors C8–T1) → grip survives; extension intact.",
    deformity: { id: "benediction", name: "Benediction-like posture on effort", desc: "Attempting a fist: radial digits flex poorly (FDS/FDP lateral fibres weak) — resembles median palsy but with biceps also out." },
    zones: ["n-lat-forearm", "h-palm-lat", "h-pal-med-digits", "h-dor-med-tips"],
    signs: ["Absent biceps jerk", "Lateral forearm + lateral hand numbness"],
    pearl: "Lateral cord = musculocutaneous + half of median. Think 'biceps + radial-side forearm flexors + lateral hand sensation'."
  },
  {
    id: "med-cord", name: "Medial cord lesion", site: "cord-medial", siteLabel: "Medial cord (C8–T1 anterior division)",
    mechanism: "Pancoast tumour invasion from below, infraclavicular stab, thoracic outlet compression.",
    nerves: ["Ulnar", "Medial root of median (C8–T1)", "Medial cutaneous nn. of arm + forearm"],
    motor: [
      ["All ulnar intrinsics", "Clawing, lost finger ab/adduction, Froment"],
      ["Thenar via median medial root", "Opposition/abduction of thumb weak"],
      ["FPL, lateral FDP, PQ (AIN fibres C8–T1)", "Weak pinch + pronation"],
      ["FCU + medial FDP", "Wrist flexion weak & deviates RADIALLY (ECRL unopposed)"]
    ],
    spared: "Shoulder/elbow (C5–7) intact; lateral hand sensation (C6–7 via lateral root) often preserved.",
    deformity: { id: "claw", name: "Claw hand + intrinsic-minus thumb", desc: "Ring/little clawing with thenar flattening; wrist flexion pulls radially." },
    zones: ["n-med-arm", "n-med-forearm", "h-palm-med", "h-pal-uln-digits", "h-dor-uln"],
    signs: ["Froment + Wartenberg signs", "Medial arm/forearm numbness (medial cutaneous nerves are medial-cord branches!)"],
    pearl: "Medial cord lesions numb the MEDIAL ARM too — that's how you localise above the elbow: medial cutaneous n. of arm is a cord branch, not an ulnar branch."
  },
  {
    id: "root-c5", name: "C5 root lesion", site: "root-c5", siteLabel: "C5 root (± dorsal scapular / long thoracic contribution)",
    mechanism: "C4/5 disc herniation, upper plexus avulsion, neuralgic amyotrophy (Parsonage–Turner).",
    nerves: ["Dorsal scapular (rhomboids)", "Suprascapular", "Axillary", "Musculocutaneous (partial)", "Long thoracic (partial)"],
    motor: [
      ["Deltoid + supraspinatus", "Abduction severely weak"],
      ["Infraspinatus", "Weak lateral rotation"],
      ["Biceps (partial)", "Flexion weak but present (C6)"],
      ["Rhomboids", "Subtle scapular instability (dorsal scapular n. is a ROOT branch)"]
    ],
    spared: "Wrist/hand fully intact — differentiates root from upper trunk (Erb) which adds wrist-flexor C6 fibres.",
    deformity: { id: "waiters-tip", name: "Shoulder-predominant weakness", desc: "Adducted, medially rotated arm tendency — but NO wrist flexion deformity (C6 wrist fibres spared)." },
    zones: ["arm-ant-c5", "arm-post-c5", "n-badge"],
    signs: ["Rhomboid weakness = lesion PROXIMAL to plexus (root level)", "Dermatomal C5 sensory loss over lateral shoulder/arm"],
    pearl: "Rhomboids (dorsal scapular n., C5 root) + serratus (long thoracic, roots) are your 'pre-plexus' witnesses: weak = root/avulsion, spared = trunk lesion."
  },
  {
    id: "root-t1", name: "T1 root lesion", site: "root-t1", siteLabel: "T1 root — Pancoast / cervical rib",
    mechanism: "Pancoast (superior sulcus) tumour, cervical rib / thoracic outlet syndrome, root avulsion.",
    nerves: ["All T1 fibres to intrinsics via ulnar + median", "Sympathetic chain (white ramus T1)"],
    motor: [
      ["Interossei + lumbricals", "Clawing + lost finger spread"],
      ["Thenar + hypothenar", "Intrinsic wasting"]
    ],
    spared: "Forearm long flexors mostly C8 → grip relatively preserved early; sensation loss is dermatomal (medial arm), not whole ulnar hand.",
    deformity: { id: "horner", name: "Horner syndrome + intrinsic wasting", desc: "Ipsilateral ptosis (Müller's muscle), miosis (dilator pupillae), anhidrosis — sympathetic outflow to the head rides T1." },
    zones: ["arm-ant-t1", "arm-post-t1"],
    signs: ["Horner syndrome", "Medial ARM (T1) dermatomal numbness — not the ulnar 1.5 digits pattern"],
    pearl: "Pancoast triad: shoulder/arm pain (T1), Horner, intrinsic hand wasting. A smoker with a claw-ish hand + small pupil = apex lung film, not EMG first."
  },
  {
    id: "axillary-neck", name: "Axillary nerve @ surgical neck", site: "br-axillary", siteLabel: "Axillary nerve at the surgical neck / quadrangular space",
    mechanism: "Surgical neck fracture, ANTERIOR shoulder dislocation, badly placed IM injection into deltoid.",
    nerves: ["Axillary (distal)"],
    motor: [
      ["Deltoid", "Abduction 15–90° lost (supraspinatus initiates 0–15°, so a trick movement remains)"],
      ["Teres minor", "Weak lateral rotation (infraspinatus compensates)"]
    ],
    spared: "Everything else in the limb — radial, median, ulnar, musculocutaneous all fine.",
    deformity: { id: "flat-shoulder", name: "Flattened shoulder contour", desc: "Deltoid wasting flattens the rounded shoulder; acromion becomes prominent." },
    zones: ["n-badge"],
    signs: ["Regimental badge numbness", "Deltoid wasting weeks later"],
    pearl: "The classic two-hit nerve: surgical neck fracture + anterior dislocation. Badge test = 5-second medico-legal insurance."
  },
  {
    id: "radial-groove", name: "Radial nerve @ spiral groove", site: "br-radial", siteLabel: "Radial nerve in the radial groove — midshaft humerus",
    mechanism: "Midshaft humeral fracture (Holstein–Lewis), 'Saturday night palsy' (arm over chair back), tourniquet palsy.",
    nerves: ["Radial below triceps branches"],
    motor: [
      ["Brachioradialis + ECRL + all PIN extensors", "WRIST DROP + finger drop at MCPs"],
      ["Supinator", "Supination weak with elbow extended (biceps compensates when flexed)"]
    ],
    spared: "TRICEPS (branches leave in/above the groove) → elbow extension intact. Sensory: posterior arm spared (branch arises in axilla).",
    deformity: { id: "wrist-drop", name: "Wrist drop", desc: "Wrist + fingers hang flexed; grip strength collapses because wrist extension can't stabilise the flexors." },
    zones: ["h-dor-rad", "n-post-forearm"],
    signs: ["Triceps jerk PRESENT (vs posterior cord lesion)", "First web space / snuffbox numbness"],
    pearl: "Midshaft # = wrist drop with triceps spared. Most Saturday-night palsies are neurapraxia → recover in weeks–months."
  },
  {
    id: "pin", name: "Posterior interosseous nerve (PIN)", site: "br-radial", siteLabel: "Deep branch of radial @ arcade of Frohse (supinator)",
    mechanism: "Radial head fracture/dislocation, supinator hypertrophy, ganglion, rheumatoid synovitis at the elbow.",
    nerves: ["PIN (pure motor continuation)"],
    motor: [
      ["ED, EDM, ECU, APL, EPB, EPL, EI", "FINGER drop + thumb extension lost"],
      ["ECU (ECRL/ECRB spared)", "Wrist extends but deviates RADIALLY — no true wrist drop"]
    ],
    spared: "ALL sensation (superficial radial branch left before the arcade); triceps; ECRL → wrist still extends.",
    deformity: { id: "finger-drop", name: "Finger drop, radial-deviating wrist extension", desc: "Fingers hang at MCPs; wrist extends toward the radial side because ECU is out." },
    zones: [],
    signs: ["NO sensory loss — the giveaway", "Weak thumb retropulsion (EPL)"],
    pearl: "PIN = motor only. 'Finger drop without wrist drop, numbness nowhere.' Radial head fracture + can't extend fingers = PIN until proven otherwise."
  },
  {
    id: "median-prox", name: "Median nerve @ elbow / supracondylar", site: "br-median-lat", siteLabel: "Median nerve proximal — supracondylar fracture / pronator teres",
    mechanism: "Supracondylar humeral fracture (children), pronator teres syndrome, ligament of Struthers.",
    nerves: ["Median (all fibres below elbow)"],
    motor: [
      ["PT + PQ", "Pronation weak (gravity assists)"],
      ["FCR, FDS, lateral FDP, FPL", "Can't flex index/middle or thumb IP → HAND OF BENEDICTION on attempted fist"],
      ["Thenar LOAF", "Opposition lost → ape hand over time"]
    ],
    spared: "FCU + medial FDP (ulnar) → ring/little still flex; wrist flexion survives but deviates ulnarly.",
    deformity: { id: "benediction", name: "Hand of benediction (on making a fist)", desc: "Index + middle stay extended when asked to make a fist — 'papal blessing'. At REST the hand looks near-normal (contrast: ulnar claw is at rest)." },
    zones: ["h-palm-lat", "h-pal-med-digits", "h-dor-med-tips"],
    signs: ["PALM numb too (palmar cutaneous branch involved — unlike CTS)", "Pronator teres syndrome: no nocturnal symptoms, palm involved"],
    pearl: "Benediction appears on ATTEMPTED FIST (median). Claw is present AT REST (ulnar). High median lesion = palm numb; CTS = palm spared."
  },
  {
    id: "cts", name: "Carpal tunnel syndrome", site: "br-median-med", siteLabel: "Median nerve in the carpal tunnel (distal)",
    mechanism: "Tenosynovitis (pregnancy, RA, hypothyroid, acromegaly, dialysis amyloid), ganglion, lunate dislocation, repetitive use.",
    nerves: ["Median distal to palmar cutaneous branch"],
    motor: [
      ["LOAF: lateral 2 lumbricals, Opponens, APB, FPB", "Weak opposition/abduction of thumb; THENAR WASTING (ape hand)"]
    ],
    spared: "PALM SENSATION (palmar cutaneous branch passes OVER the retinaculum); all forearm muscles; FDS/FDP → no benediction.",
    deformity: { id: "ape", name: "Ape (simian) hand", desc: "Thenar eminence flattens; thumb lies adducted in the plane of the palm, unable to oppose." },
    zones: ["h-pal-med-digits", "h-dor-med-tips"],
    signs: ["Nocturnal paraesthesia, flick sign", "Phalen (wrist flexion 60 s) + Tinel over tunnel", "Durkan compression test (most sensitive)"],
    pearl: "CTS = lateral 3.5 digits numb, palm SPARED, thenar wastes late. Lunate dislocation causes ACUTE carpal tunnel — check after wrist trauma."
  },
  {
    id: "ulnar-elbow", name: "Ulnar nerve @ elbow", site: "br-ulnar", siteLabel: "Ulnar nerve behind medial epicondyle — cubital tunnel",
    mechanism: "Medial epicondyle fracture, cubital tunnel syndrome (elbow flexion narrows it), leaning on elbows, tardy palsy after childhood lateral condyle nonunion (cubitus valgus).",
    nerves: ["Ulnar below FCU branches origin level (FCU + medial FDP affected)"],
    motor: [
      ["FCU + medial half FDP", "Weak ulnar wrist flexion; ring/little DIP flexion weak → LESS clawing (ulnar paradox)"],
      ["Interossei + medial lumbricals", "Ring/little claw at rest; lost finger ab/adduction"],
      ["Adductor pollicis", "Froment sign"],
      ["Hypothenar", "Hypothenar + interosseous guttering"]
    ],
    spared: "Median territory; dorsal + palmar cutaneous branches arise distal → BOTH surfaces of medial 1.5 digits numb.",
    deformity: { id: "claw", name: "Ulnar claw (partial claw hand)", desc: "Ring + little: MCP hyperextended (lumbricals dead, extensor unopposed), IPs flexed (long flexors unopposed — but FDP weak here, so clawing is milder than a wrist lesion)." },
    zones: ["h-palm-med", "h-pal-uln-digits", "h-dor-uln"],
    signs: ["Froment sign (thumb IP flexes on paper pinch)", "Wartenberg sign (little finger drifts abducted — 3rd palmar interosseous dead)", "Tinel at cubital tunnel"],
    pearl: "ULNAR PARADOX: the MORE proximal the lesion, the LESS the claw (FDP to ring/little also paralysed). A wrist lesion claws harder."
  },
  {
    id: "guyon", name: "Ulnar nerve @ Guyon's canal", site: "br-ulnar", siteLabel: "Ulnar nerve at the wrist — Guyon's canal / hook of hamate",
    mechanism: "Cyclist handlebar compression, hook of hamate fracture (racket sports), ganglion.",
    nerves: ["Ulnar superficial ± deep branch (dorsal + palmar cutaneous branches already left)"],
    motor: [
      ["All interossei + medial lumbricals", "SEVERE clawing of ring/little (FDP intact pulls IPs hard — ulnar paradox)"],
      ["Adductor pollicis + hypothenar", "Froment + weak pinch"]
    ],
    spared: "FCU + FDP (forearm branches) → strong IP flexion worsens claw; DORSAL hand sensation spared (dorsal cutaneous br. leaves 5 cm proximal); medial palm spared (palmar cutaneous br.).",
    deformity: { id: "claw", name: "Marked ulnar claw", desc: "Ring + little MCP hyperextension with strong IP flexion — the 'high claw' of distal lesions." },
    zones: ["h-pal-uln-digits"],
    signs: ["Dorsomedial hand sensation INTACT — localises lesion to the wrist", "Froment sign"],
    pearl: "Guyon = claw WITHOUT dorsal numbness. Hook of hamate fracture in a golfer/batter with ulnar claw → carpal tunnel view X-ray."
  },
  {
    id: "long-thoracic-l", name: "Long thoracic nerve injury", site: "br-longthoracic", siteLabel: "Long thoracic nerve on serratus anterior (medial axillary wall)",
    mechanism: "Axillary node dissection/mastectomy, stab wound, chest tube insertion, carrying heavy loads on the shoulder, neuralgic amyotrophy.",
    nerves: ["Long thoracic (C5–C7)"],
    motor: [
      ["Serratus anterior", "Scapula not held against thorax; upward rotation of glenoid lost → can't abduct above 90°"]
    ],
    spared: "Deltoid + supraspinatus fine → 0–90° abduction works; everything else normal.",
    deformity: { id: "winged", name: "Winged scapula (medial winging)", desc: "Medial border + inferior angle lift off the thorax, exaggerated by pushing against a wall." },
    zones: [],
    signs: ["Wall-push test", "No sensory loss (pure motor)"],
    pearl: "Medial winging = long thoracic (serratus). LATERAL winging = spinal accessory (trapezius, posterior triangle surgery). Different nerve, different wing."
  },
  {
    id: "suprascap-l", name: "Suprascapular nerve entrapment", site: "br-suprascap", siteLabel: "Suprascapular nerve @ suprascapular / spinoglenoid notch",
    mechanism: "Notch cyst (ganglion from labral tear), volleyball/overhead athletes, backpack compression, scapular fracture.",
    nerves: ["Suprascapular"],
    motor: [
      ["Supraspinatus", "Weak initiation of abduction (0–15°)"],
      ["Infraspinatus", "Weak lateral rotation; infraspinous fossa wasting"]
    ],
    spared: "Deltoid (axillary) → abduction recoverable past 15°; no cutaneous sensory loss.",
    deformity: { id: "flat-shoulder", name: "Posterior shoulder wasting", desc: "Hollowing of supraspinous/infraspinous fossae; 'infraspinatus crossover sign' on MRI when only distal (spinoglenoid) fibres hit." },
    zones: [],
    signs: ["Painful weak lateral rotation (external rotation lag)", "No numbness — articular pain only"],
    pearl: "Suprascapular notch hits BOTH muscles; spinoglenoid notch hits ONLY infraspinatus (supraspinatus branch already left)."
  },
  {
    id: "common-fibular", name: "Common fibular nerve @ fibular neck", site: "peripheral", siteLabel: "Common fibular nerve winding around the fibular neck (popliteal fossa exit)",
    mechanism: "Fibular neck fracture, tight plaster cast, prolonged leg-crossing / bed rest, weight loss ('slimmer's palsy').",
    nerves: ["Common fibular → deep + superficial fibular"],
    motor: [
      ["Tibialis anterior, EHL, EDL (deep fibular)", "Dorsiflexion + toe extension lost → FOOT DROP"],
      ["Fibularis longus/brevis (superficial)", "Eversion lost → foot rests inverted (equinovarus)"]
    ],
    spared: "Plantarflexion + inversion (tibial n.) intact; knee flexion intact.",
    deformity: { id: "foot-drop", name: "Foot drop + high-stepping gait", desc: "Foot hangs plantarflexed & inverted; patient lifts the knee high to clear the toes (steppage gait), foot slaps down." },
    zones: [],
    signs: ["Dorsum of foot numb (superficial fibular) + FIRST WEB SPACE (deep fibular)", "Tinel at fibular neck"],
    pearl: "The most commonly injured nerve in the LOWER limb — it's subcutaneous at the fibular neck. L5 radiculopathy mimics it BUT also weakens inversion (tibialis posterior, tibial n.) — inversion spared = fibular nerve."
  },
  {
    id: "mc-l", name: "Musculocutaneous nerve injury", site: "br-mc", siteLabel: "Musculocutaneous nerve (isolated — rare)",
    mechanism: "Stab/shoulder surgery through coracobrachialis, heavy backpack straps, strenuous exercise (rowers).",
    nerves: ["Musculocutaneous"],
    motor: [
      ["Biceps + brachialis + coracobrachialis", "Elbow flexion markedly weak (brachioradialis, radial n., compensates)"],
      ["Biceps", "Supination weak with elbow extended"]
    ],
    spared: "Triceps, all wrist/hand function; brachioradialis keeps some flexion.",
    deformity: { id: "waiters-tip", name: "No classic posture — flexion/supination weakness", desc: "Arm posture near-normal; weakness shows on resisted flexion in supination." },
    zones: ["n-lat-forearm"],
    signs: ["Absent biceps jerk", "Lateral forearm numbness"],
    pearl: "Isolated MC injury is rare — if 'biceps palsy' comes with shoulder signs, think upper trunk (Erb) instead."
  }
];

/* Sensory zone metadata (used by maps + legends) */
const SENSORY_ZONES = {
  "arm-ant-c5": "C5 dermatome — lateral arm", "arm-ant-c6": "C6 — lateral forearm & thumb", "arm-ant-c7": "C7 — middle finger/forearm", "arm-ant-c8": "C8 — medial forearm & little finger", "arm-ant-t1": "T1 — medial arm", "arm-ant-t2": "T2 — axilla/upper medial arm",
  "arm-post-c5": "C5 posterior", "arm-post-c6": "C6 posterior", "arm-post-c7": "C7 posterior", "arm-post-c8": "C8 posterior", "arm-post-t1": "T1 posterior",
  "n-badge": "Axillary n. — regimental badge", "n-post-arm": "Post. cutaneous n. of arm (radial)", "n-post-forearm": "Post. cutaneous n. of forearm (radial)", "n-lat-forearm": "Lat. cutaneous n. of forearm (musculocutaneous)", "n-med-forearm": "Med. cutaneous n. of forearm (medial cord)", "n-med-arm": "Med. cutaneous n. of arm (medial cord)", "n-icb": "Intercostobrachial (T2)",
  "h-palm-lat": "Median palmar cutaneous br. (lateral palm)", "h-palm-med": "Ulnar palmar cutaneous br. (medial palm)", "h-pal-med-digits": "Median — palmar lateral 3.5 digits", "h-pal-uln-digits": "Ulnar — palmar medial 1.5 digits",
  "h-dor-rad": "Superficial radial — dorsolateral hand", "h-dor-uln": "Dorsal ulnar cutaneous — dorsomedial hand", "h-dor-med-tips": "Median — dorsal fingertips (nail beds)"
};

g.DATA = g.DATA || {};
Object.assign(g.DATA, { NERVES, LESIONS, SENSORY_ZONES });
})(typeof window !== "undefined" ? window : globalThis);
