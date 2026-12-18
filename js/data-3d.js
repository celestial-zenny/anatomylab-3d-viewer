/* AnatomyLab · data-3d.js — upper- and lower-limb structures for the 3D viewer.
   Meshes: BodyParts3D (Database Center for Life Science), as per-structure binary STL files
   in the Kevin-Mattheus-Moerman/BodyParts3D GitHub repo. All structures are RIGHT side.
   Licence: CC BY 4.0 (dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html). Keep the attribution
   in the footer and on the About screen.
   kb = size of the raw STL files (input to tools/glb). The app downloads the compressed
   models/*.glb files instead; their sizes are in models/manifest.json.
   Nerves and the main limb vessels are not in BodyParts3D: they are schematic tubes
   (see the end of STRUCTURES_3D). */
(function (g) {
"use strict";

/* Point this at your fork. Must end with "/". File URL = BP3D_BASE + file + ".stl" */
const BP3D_BASE = "https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/main/assets/BodyParts3D_data/stl/";

const LAYERS_3D = [
  { id: "bone", name: "Bones", color: "#e8dcc4" },
  { id: "muscle", name: "Muscles", color: "#c0574f" },
  { id: "nerve", name: "Nerves", color: "#f2c94c" },
  { id: "artery", name: "Arteries", color: "#e0453a" },
  { id: "vein", name: "Veins", color: "#3f6fd8" }
];

/* files: FMA / BP IDs in the repo. Multi-part muscles list every part file.
   link: existing module + topic id the structure opens ("Study this").
   match: words/abbreviations that name this structure in the existing module text. They are
   used to find which 3D structures a nerve, space, anastomosis or lesion mentions.
   ALL-CAPS entries match case-sensitively as whole words (e.g. "PT"), others ignore case.
   "re:" entries are regular expressions (case-insensitive), still matched as whole words.
   rg: body region — missing = upper limb, "ll" = lower limb. The app only passes the chosen
   region's structures to the viewer, the quiz and the text matching. */
const STRUCTURES_3D = [
  { id: "clavicle", name: "Clavicle", layer: "bone", files: ["FMA13322"], kb: 249, link: { module: "spaces", topic: "axilla" }, match: ["clavicle"] },
  { id: "scapula", name: "Scapula", layer: "bone", files: ["FMA13395"], kb: 5530, link: { module: "flow", topic: "scapular" }, match: ["scapula"] },
  { id: "humerus", name: "Humerus", layer: "bone", files: ["FMA23130"], kb: 794, link: { module: "dissect", topic: "arm" }, match: ["humerus"] },
  { id: "radius", name: "Radius", layer: "bone", files: ["FMA23464"], kb: 136, link: { module: "dissect", topic: "forearm" }, match: ["radius"] },
  { id: "ulna", name: "Ulna", layer: "bone", files: ["FMA23467"], kb: 175, link: { module: "dissect", topic: "forearm" }, match: ["ulna"] },
  { id: "scaphoid", name: "Scaphoid", layer: "bone", files: ["FMA24435"], kb: 52, link: { module: "lesions", topic: "cts" }, match: ["scaphoid"] },
  { id: "lunate", name: "Lunate", layer: "bone", files: ["FMA24437"], kb: 42, link: { module: "clinical", topic: "lunate" }, match: ["lunate"] },
  { id: "triquetral", name: "Triquetral", layer: "bone", files: ["FMA24439"], kb: 34, link: { module: "flow", topic: "wrist" }, match: ["triquetral"] },
  { id: "pisiform", name: "Pisiform", layer: "bone", files: ["FMA24441"], kb: 19, link: { module: "lesions", topic: "guyon" }, match: ["pisiform"] },
  { id: "trapezium", name: "Trapezium", layer: "bone", files: ["FMA24443"], kb: 50, link: { module: "lesions", topic: "cts" }, match: ["trapezium"] },
  { id: "trapezoid", name: "Trapezoid", layer: "bone", files: ["FMA23725"], kb: 30, link: { module: "flow", topic: "wrist" }, match: ["trapezoid"] },
  { id: "capitate", name: "Capitate", layer: "bone", files: ["FMA24446"], kb: 62, link: { module: "flow", topic: "wrist" }, match: ["capitate"] },
  { id: "hamate", name: "Hamate", layer: "bone", files: ["FMA24448"], kb: 56, link: { module: "lesions", topic: "guyon" }, match: ["hamate"] },
  /* hand bones */
  { id: "mc1", name: "First metacarpal", layer: "bone", files: ["FMA24464"], kb: 118, link: { module: "flow", topic: "wrist" }, match: ["first metacarpal"] },
  { id: "mc2", name: "Second metacarpal", layer: "bone", files: ["FMA24466"], kb: 157, link: { module: "flow", topic: "wrist" }, match: ["second metacarpal"] },
  { id: "mc3", name: "Third metacarpal", layer: "bone", files: ["FMA24468"], kb: 147, link: { module: "flow", topic: "wrist" }, match: ["third metacarpal"] },
  { id: "mc4", name: "Fourth metacarpal", layer: "bone", files: ["FMA24470"], kb: 112, link: { module: "flow", topic: "wrist" }, match: ["fourth metacarpal"] },
  { id: "mc5", name: "Fifth metacarpal", layer: "bone", files: ["FMA24472"], kb: 106, link: { module: "flow", topic: "wrist" }, match: ["fifth metacarpal"] },
  { id: "pp1", name: "Proximal phalanx of thumb", layer: "bone", files: ["FMA24450"], kb: 66, link: { module: "flow", topic: "wrist" }, match: ["proximal phalanx of thumb"] },
  { id: "pp2", name: "Proximal phalanx of index finger", layer: "bone", files: ["FMA24451"], kb: 81, link: { module: "flow", topic: "wrist" }, match: ["proximal phalanx of index finger"] },
  { id: "pp3", name: "Proximal phalanx of middle finger", layer: "bone", files: ["FMA24452"], kb: 96, link: { module: "flow", topic: "wrist" }, match: ["proximal phalanx of middle finger"] },
  { id: "pp4", name: "Proximal phalanx of ring finger", layer: "bone", files: ["FMA24453"], kb: 79, link: { module: "flow", topic: "wrist" }, match: ["proximal phalanx of ring finger"] },
  { id: "pp5", name: "Proximal phalanx of little finger", layer: "bone", files: ["FMA24454"], kb: 59, link: { module: "flow", topic: "wrist" }, match: ["proximal phalanx of little finger"] },
  { id: "mp2", name: "Middle phalanx of index finger", layer: "bone", files: ["FMA24455"], kb: 55, link: { module: "flow", topic: "wrist" }, match: ["middle phalanx of index finger"] },
  { id: "mp3", name: "Middle phalanx of middle finger", layer: "bone", files: ["FMA24456"], kb: 72, link: { module: "flow", topic: "wrist" }, match: ["middle phalanx of middle finger"] },
  { id: "mp4", name: "Middle phalanx of ring finger", layer: "bone", files: ["FMA24457"], kb: 66, link: { module: "flow", topic: "wrist" }, match: ["middle phalanx of ring finger"] },
  { id: "mp5", name: "Middle phalanx of little finger", layer: "bone", files: ["FMA24458"], kb: 44, link: { module: "flow", topic: "wrist" }, match: ["middle phalanx of little finger"] },
  { id: "dp1", name: "Distal phalanx of thumb", layer: "bone", files: ["FMA24459"], kb: 50, link: { module: "flow", topic: "wrist" }, match: ["distal phalanx of thumb"] },
  { id: "dp2", name: "Distal phalanx of index finger", layer: "bone", files: ["FMA24460"], kb: 32, link: { module: "flow", topic: "wrist" }, match: ["distal phalanx of index finger"] },
  { id: "dp3", name: "Distal phalanx of middle finger", layer: "bone", files: ["FMA24461"], kb: 31, link: { module: "flow", topic: "wrist" }, match: ["distal phalanx of middle finger"] },
  { id: "dp4", name: "Distal phalanx of ring finger", layer: "bone", files: ["FMA24462"], kb: 22, link: { module: "flow", topic: "wrist" }, match: ["distal phalanx of ring finger"] },
  { id: "dp5", name: "Distal phalanx of little finger", layer: "bone", files: ["FMA24463"], kb: 22, link: { module: "flow", topic: "wrist" }, match: ["distal phalanx of little finger"] },
  { id: "deltoid", name: "Deltoid", layer: "muscle", files: ["FMA34680", "FMA34682", "FMA34684"], kb: 5018, link: { module: "nerves", topic: "axillary" }, match: ["deltoid"] },
  { id: "supraspinatus", name: "Supraspinatus", layer: "muscle", files: ["FMA32544"], kb: 699, link: { module: "nerves", topic: "suprascapular" }, match: ["supraspinatus"] },
  { id: "infraspinatus", name: "Infraspinatus", layer: "muscle", files: ["FMA32547"], kb: 1546, link: { module: "nerves", topic: "suprascapular" }, match: ["infraspinatus"] },
  { id: "teres-minor", name: "Teres minor", layer: "muscle", files: ["FMA32553"], kb: 743, link: { module: "nerves", topic: "axillary" }, match: ["teres minor"] },
  { id: "teres-major", name: "Teres major", layer: "muscle", files: ["FMA32551"], kb: 837, link: { module: "spaces", topic: "quadrangular" }, match: ["teres major"] },
  { id: "subscapularis", name: "Subscapularis", layer: "muscle", files: ["FMA13414"], kb: 1495, link: { module: "spaces", topic: "axilla" }, match: ["subscapularis"] },
  { id: "pec-major", name: "Pectoralis major", layer: "muscle", files: ["FMA34690", "FMA79979", "FMA45874"], kb: 2581, link: { module: "spaces", topic: "axilla" }, match: ["pectoralis major"] },
  { id: "pec-minor", name: "Pectoralis minor", layer: "muscle", files: ["FMA13375"], kb: 2214, link: { module: "spaces", topic: "axilla" }, match: ["pectoralis minor"] },
  { id: "lat-dorsi", name: "Latissimus dorsi", layer: "muscle", files: ["FMA13358"], kb: 11131, link: { module: "spaces", topic: "axilla" }, match: ["latissimus dorsi", "latissimus"] },
  { id: "serratus-ant", name: "Serratus anterior", layer: "muscle", files: ["FMA13398"], kb: 12140, link: { module: "nerves", topic: "long-thoracic" }, match: ["serratus anterior"] },
  { id: "coracobrachialis", name: "Coracobrachialis", layer: "muscle", files: ["FMA37665"], kb: 568, link: { module: "nerves", topic: "musculocutaneous" }, match: ["coracobrachialis"] },
  { id: "biceps", name: "Biceps brachii", layer: "muscle", files: ["FMA37686", "FMA37684"], kb: 2934, link: { module: "nerves", topic: "musculocutaneous" }, match: ["biceps brachii", "re:biceps(?!\\s+femoris)"] },
  { id: "brachialis", name: "Brachialis", layer: "muscle", files: ["FMA37668"], kb: 1708, link: { module: "nerves", topic: "musculocutaneous" }, match: ["brachialis"] },
  { id: "triceps", name: "Triceps brachii", layer: "muscle", files: ["FMA37699", "FMA37697", "FMA37695"], kb: 5014, link: { module: "nerves", topic: "radial" }, match: ["triceps"] },
  { id: "anconeus", name: "Anconeus", layer: "muscle", files: ["FMA37705"], kb: 704, link: { module: "nerves", topic: "radial" }, match: ["anconeus"] },
  { id: "brachioradialis", name: "Brachioradialis", layer: "muscle", files: ["FMA38486"], kb: 3572, link: { module: "spaces", topic: "cubital" }, match: ["brachioradialis", "BR"] },
  { id: "pronator-teres", name: "Pronator teres", layer: "muscle", files: ["FMA38560", "FMA38562"], kb: 1823, link: { module: "nerves", topic: "median" }, match: ["pronator teres", "PT"] },
  { id: "fcr", name: "Flexor carpi radialis", layer: "muscle", files: ["FMA38460"], kb: 816, link: { module: "nerves", topic: "median" }, match: ["flexor carpi radialis", "FCR"] },
  { id: "palmaris-longus", name: "Palmaris longus", layer: "muscle", files: ["FMA38463"], kb: 2168, link: { module: "nerves", topic: "median" }, match: ["palmaris longus", "PL"] },
  { id: "fcu", name: "Flexor carpi ulnaris", layer: "muscle", files: ["FMA38617", "FMA38619"], kb: 2653, link: { module: "nerves", topic: "ulnar" }, match: ["flexor carpi ulnaris", "FCU"] },
  { id: "fds", name: "Flexor digitorum superficialis", layer: "muscle", files: ["FMA38638", "FMA38640"], kb: 6880, link: { module: "nerves", topic: "median" }, match: ["flexor digitorum superficialis", "FDS"] },
  { id: "fdp", name: "Flexor digitorum profundus", layer: "muscle", files: ["FMA38479"], kb: 3481, link: { module: "nerves", topic: "ulnar" }, match: ["flexor digitorum profundus", "FDP"] },
  { id: "fpl", name: "Flexor pollicis longus", layer: "muscle", files: ["FMA38482"], kb: 930, link: { module: "nerves", topic: "median" }, match: ["flexor pollicis longus", "FPL"] },
  { id: "pronator-quadratus", name: "Pronator quadratus", layer: "muscle", files: ["FMA38454"], kb: 716, link: { module: "nerves", topic: "median" }, match: ["pronator quadratus", "PQ"] },
  { id: "supinator", name: "Supinator", layer: "muscle", files: ["FMA38513"], kb: 1350, link: { module: "lesions", topic: "pin" }, match: ["supinator"] },
  { id: "ecrl", name: "Extensor carpi radialis longus", layer: "muscle", files: ["FMA38495"], kb: 1813, link: { module: "nerves", topic: "radial" }, match: ["extensor carpi radialis longus", "ECRL"] },
  { id: "ecrb", name: "Extensor carpi radialis brevis", layer: "muscle", files: ["FMA38498"], kb: 1537, link: { module: "nerves", topic: "radial" }, match: ["extensor carpi radialis brevis", "ECRB"] },
  { id: "ed", name: "Extensor digitorum", layer: "muscle", files: ["FMA38501"], kb: 3146, link: { module: "nerves", topic: "radial" }, match: ["extensor digitorum", "ED"] },
  { id: "ecu", name: "Extensor carpi ulnaris", layer: "muscle", files: ["BP45", "BP47"], kb: 2385, link: { module: "nerves", topic: "radial" }, match: ["extensor carpi ulnaris", "ECU"] },
  { id: "epl", name: "Extensor pollicis longus", layer: "muscle", files: ["FMA38522"], kb: 792, link: { module: "nerves", topic: "radial" }, match: ["extensor pollicis longus", "EPL"] },
  /* hand + extra forearm muscles (flexor retinaculum is a ligament, kept in this layer) */
  { id: "apb", name: "Abductor pollicis brevis", layer: "muscle", files: ["FMA37386"], kb: 310, link: { module: "lesions", topic: "cts" }, match: ["abductor pollicis brevis", "APB", "thenar"] },
  { id: "fpb", name: "Flexor pollicis brevis", layer: "muscle", files: ["FMA46110", "FMA65198"], kb: 401, link: { module: "lesions", topic: "cts" }, match: ["flexor pollicis brevis", "FPB", "thenar"] },
  { id: "op", name: "Opponens pollicis", layer: "muscle", files: ["FMA37390"], kb: 386, link: { module: "lesions", topic: "cts" }, match: ["opponens pollicis", "opponens", "thenar"] },
  { id: "adductor-pollicis", name: "Adductor pollicis", layer: "muscle", files: ["FMA46121", "FMA46123"], kb: 726, link: { module: "lesions", topic: "guyon" }, match: ["adductor pollicis"] },
  { id: "adm", name: "Abductor digiti minimi", layer: "muscle", files: ["FMA37396"], kb: 345, link: { module: "lesions", topic: "guyon" }, match: ["abductor digiti minimi", "ADM", "hypothenar"] },
  { id: "fdm", name: "Flexor digiti minimi brevis", layer: "muscle", files: ["FMA37398"], kb: 153, link: { module: "lesions", topic: "guyon" }, match: ["flexor digiti minimi", "FDM", "hypothenar"] },
  { id: "odm", name: "Opponens digiti minimi", layer: "muscle", files: ["FMA37400"], kb: 227, link: { module: "lesions", topic: "guyon" }, match: ["opponens digiti minimi", "ODM", "hypothenar"] },
  { id: "dorsal-interossei", name: "Dorsal interossei (set)", layer: "muscle", files: ["FMA42404"], kb: 846, link: { module: "nerves", topic: "ulnar" }, match: ["dorsal interossei", "interossei"] },
  { id: "palmar-interossei", name: "Palmar interossei (set)", layer: "muscle", files: ["FMA42402"], kb: 271, link: { module: "nerves", topic: "ulnar" }, match: ["palmar interossei", "interossei"] },
  { id: "lumbricals", name: "Lumbricals (set)", layer: "muscle", files: ["FMA42398"], kb: 744, link: { module: "lesions", topic: "klumpke" }, match: ["lumbricals", "lumbrical"] },
  { id: "apl", name: "Abductor pollicis longus", layer: "muscle", files: ["FMA38516"], kb: 1209, link: { module: "clinical", topic: "snuffbox" }, match: ["abductor pollicis longus", "APL"] },
  { id: "epb", name: "Extensor pollicis brevis", layer: "muscle", files: ["FMA38519"], kb: 572, link: { module: "clinical", topic: "snuffbox" }, match: ["extensor pollicis brevis", "EPB"] },
  { id: "ei", name: "Extensor indicis", layer: "muscle", files: ["FMA38525"], kb: 569, link: { module: "lesions", topic: "pin" }, match: ["extensor indicis", "EI"] },
  { id: "edm", name: "Extensor digiti minimi", layer: "muscle", files: ["FMA38504"], kb: 1051, link: { module: "lesions", topic: "pin" }, match: ["extensor digiti minimi", "EDM"] },
  { id: "flexor-retinaculum", name: "Flexor retinaculum (ligament)", layer: "muscle", files: ["FMA40120"], kb: 520, link: { module: "clinical", topic: "cts-card" }, match: ["flexor retinaculum"] },
  { id: "subclavian-a", name: "Subclavian artery", layer: "artery", files: ["FMA3953"], kb: 110, link: { module: "flow", topic: "scapular" }, match: ["subclavian artery", "subclavian a."] },
  { id: "subclavian-v", name: "Subclavian vein", layer: "vein", files: ["FMA4755"], kb: 46, link: { module: "spaces", topic: "axilla" }, match: ["subclavian vein", "subclavian v."] },
  /* ---- lower limb ---- */
  { id: "hip-bone", rg: "ll", name: "Hip bone", layer: "bone", files: ["FMA16586"], kb: 474, link: { module: "spaces", topic: "gsf" }, match: ["hip bone", "ilium", "ischium", "ischial", "pubic", "acetabulum", "iliac crest", "greater sciatic notch"] },
  { id: "femur", rg: "ll", name: "Femur", layer: "bone", files: ["FMA24474"], kb: 634, link: { module: "clinical", topic: "nof" }, match: ["femur", "femoral head", "femoral neck", "greater trochanter", "lesser trochanter", "femoral condyle"] },
  { id: "patella", rg: "ll", name: "Patella", layer: "bone", files: ["FMA24486"], kb: 65, link: { module: "flow", topic: "knee" }, match: ["patella"] },
  { id: "tibia", rg: "ll", name: "Tibia", layer: "bone", files: ["FMA24477"], kb: 334, link: { module: "dissect", topic: "leg" }, match: ["tibia", "tibial plateau", "medial malleolus"] },
  { id: "fibula", rg: "ll", name: "Fibula", layer: "bone", files: ["FMA24480"], kb: 225, link: { module: "clinical", topic: "fibular-neck" }, match: ["fibula", "fibular neck", "lateral malleolus"] },
  { id: "talus", rg: "ll", name: "Talus", layer: "bone", files: ["FMA24482"], kb: 291, link: { module: "clinical", topic: "ankle-sprain" }, match: ["talus"] },
  { id: "calcaneus", rg: "ll", name: "Calcaneus", layer: "bone", files: ["FMA24497"], kb: 266, link: { module: "clinical", topic: "achilles" }, match: ["calcaneus", "calcaneal", "sustentaculum tali"] },
  { id: "navicular", rg: "ll", name: "Navicular", layer: "bone", files: ["FMA24500"], kb: 147, link: { module: "flow", topic: "plantar" }, match: ["navicular"] },
  { id: "cuboid", rg: "ll", name: "Cuboid", layer: "bone", files: ["FMA24528"], kb: 177, link: { module: "flow", topic: "plantar" }, match: ["cuboid"] },
  { id: "medial-cuneiform", rg: "ll", name: "Medial cuneiform", layer: "bone", files: ["FMA24521"], kb: 200, link: { module: "flow", topic: "plantar" }, match: ["re:cuneiforms?"] },
  { id: "intermediate-cuneiform", rg: "ll", name: "Intermediate cuneiform", layer: "bone", files: ["FMA24523"], kb: 95, link: { module: "flow", topic: "plantar" }, match: ["re:cuneiforms?"] },
  { id: "lateral-cuneiform", rg: "ll", name: "Lateral cuneiform", layer: "bone", files: ["FMA24525"], kb: 132, link: { module: "flow", topic: "plantar" }, match: ["re:cuneiforms?"] },
  { id: "mt1", rg: "ll", name: "1st metatarsal", layer: "bone", files: ["FMA24507"], kb: 238, link: { module: "flow", topic: "plantar" }, match: ["first metatarsal", "1st metatarsal", "re:metatarsals?"] },
  { id: "mt2", rg: "ll", name: "2nd metatarsal", layer: "bone", files: ["FMA24509"], kb: 159, link: { module: "flow", topic: "plantar" }, match: ["2nd metatarsal", "re:metatarsals?"] },
  { id: "mt3", rg: "ll", name: "3rd metatarsal", layer: "bone", files: ["FMA24511"], kb: 148, link: { module: "flow", topic: "plantar" }, match: ["3rd metatarsal", "re:metatarsals?"] },
  { id: "mt4", rg: "ll", name: "4th metatarsal", layer: "bone", files: ["FMA24513"], kb: 142, link: { module: "flow", topic: "plantar" }, match: ["4th metatarsal", "re:metatarsals?"] },
  { id: "mt5", rg: "ll", name: "5th metatarsal", layer: "bone", files: ["FMA24515"], kb: 167, link: { module: "clinical", topic: "ankle-sprain" }, match: ["5th metatarsal", "re:metatarsals?"] },
  { id: "toe-pp1", rg: "ll", name: "Proximal phalanx, big toe", layer: "bone", files: ["FMA43253"], kb: 102, link: { module: "flow", topic: "plantar" }, match: ["big toe"] },
  { id: "toe-dp1", rg: "ll", name: "Distal phalanx, big toe", layer: "bone", files: ["FMA32650"], kb: 78, link: { module: "flow", topic: "plantar" }, match: ["big toe"] },
  { id: "toe-pp2", rg: "ll", name: "Proximal phalanx, 2nd toe", layer: "bone", files: ["FMA32634"], kb: 66, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-pp3", rg: "ll", name: "Proximal phalanx, 3rd toe", layer: "bone", files: ["FMA32636"], kb: 59, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-pp4", rg: "ll", name: "Proximal phalanx, 4th toe", layer: "bone", files: ["FMA32638"], kb: 53, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-pp5", rg: "ll", name: "Proximal phalanx, 5th toe", layer: "bone", files: ["FMA32640"], kb: 56, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-mp2", rg: "ll", name: "Middle phalanx, 2nd toe", layer: "bone", files: ["FMA32642"], kb: 31, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-mp3", rg: "ll", name: "Middle phalanx, 3rd toe", layer: "bone", files: ["FMA32644"], kb: 31, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-mp4", rg: "ll", name: "Middle phalanx, 4th toe", layer: "bone", files: ["FMA32646"], kb: 25, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-mp5", rg: "ll", name: "Middle phalanx, 5th toe", layer: "bone", files: ["FMA230986"], kb: 14, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-dp2", rg: "ll", name: "Distal phalanx, 2nd toe", layer: "bone", files: ["FMA32652"], kb: 22, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-dp3", rg: "ll", name: "Distal phalanx, 3rd toe", layer: "bone", files: ["FMA32654"], kb: 16, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-dp4", rg: "ll", name: "Distal phalanx, 4th toe", layer: "bone", files: ["FMA32656"], kb: 17, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "toe-dp5", rg: "ll", name: "Distal phalanx, 5th toe", layer: "bone", files: ["FMA32658"], kb: 13, link: { module: "flow", topic: "plantar" }, match: [] },
  { id: "foot-sesamoids", rg: "ll", name: "Sesamoids of the big toe", layer: "bone", files: ["FMA45097"], kb: 28, link: { module: "flow", topic: "plantar" }, match: ["sesamoid"] },
  { id: "gluteus-maximus", rg: "ll", name: "Gluteus maximus", layer: "muscle", files: ["FMA22328"], kb: 1671, link: { module: "nerves", topic: "inf-gluteal" }, match: ["gluteus maximus"] },
  { id: "gluteus-medius", rg: "ll", name: "Gluteus medius", layer: "muscle", files: ["FMA22330"], kb: 2530, link: { module: "nerves", topic: "sup-gluteal" }, match: ["gluteus medius", "re:gluteus medius( and |/)minimus"] },
  { id: "gluteus-minimus", rg: "ll", name: "Gluteus minimus", layer: "muscle", files: ["FMA22332"], kb: 3081, link: { module: "nerves", topic: "sup-gluteal" }, match: ["gluteus minimus", "re:gluteus medius( and |/)minimus"] },
  { id: "tfl", rg: "ll", name: "Tensor fasciae latae", layer: "muscle", files: ["FMA22425"], kb: 912, link: { module: "nerves", topic: "sup-gluteal" }, match: ["tensor fasciae latae", "TFL"] },
  { id: "piriformis", rg: "ll", name: "Piriformis", layer: "muscle", files: ["FMA22340"], kb: 737, link: { module: "spaces", topic: "gsf" }, match: ["piriformis"] },
  { id: "gemellus-superior", rg: "ll", name: "Gemellus superior", layer: "muscle", files: ["FMA22334"], kb: 220, link: { module: "spaces", topic: "lsf" }, match: ["gemellus superior", "gemelli"] },
  { id: "obturator-internus", rg: "ll", name: "Obturator internus", layer: "muscle", files: ["FMA22324"], kb: 1844, link: { module: "spaces", topic: "lsf" }, match: ["obturator internus"] },
  { id: "gemellus-inferior", rg: "ll", name: "Gemellus inferior", layer: "muscle", files: ["FMA22336"], kb: 477, link: { module: "spaces", topic: "lsf" }, match: ["gemellus inferior", "gemelli"] },
  { id: "quadratus-femoris", rg: "ll", name: "Quadratus femoris", layer: "muscle", files: ["FMA22338"], kb: 818, link: { module: "spaces", topic: "gsf" }, match: ["quadratus femoris"] },
  { id: "obturator-externus", rg: "ll", name: "Obturator externus", layer: "muscle", files: ["FMA22326"], kb: 574, link: { module: "nerves", topic: "obturator" }, match: ["obturator externus"] },
  { id: "iliacus", rg: "ll", name: "Iliacus", layer: "muscle", files: ["FMA22322"], kb: 2168, link: { module: "nerves", topic: "femoral" }, match: ["iliacus", "iliopsoas"] },
  { id: "psoas-major", rg: "ll", name: "Psoas major", layer: "muscle", files: ["FMA22342"], kb: 2764, link: { module: "nerves", topic: "femoral" }, match: ["psoas", "iliopsoas"] },
  { id: "pectineus", rg: "ll", name: "Pectineus", layer: "muscle", files: ["FMA22450"], kb: 983, link: { module: "spaces", topic: "femoral-triangle" }, match: ["pectineus"] },
  { id: "adductor-longus", rg: "ll", name: "Adductor longus", layer: "muscle", files: ["FMA22456"], kb: 1813, link: { module: "nerves", topic: "obturator" }, match: ["adductor longus", "adductors"] },
  { id: "adductor-brevis", rg: "ll", name: "Adductor brevis", layer: "muscle", files: ["FMA22452"], kb: 1055, link: { module: "nerves", topic: "obturator" }, match: ["adductor brevis", "re:adductor longus, brevis", "adductors"] },
  { id: "adductor-magnus", rg: "ll", name: "Adductor magnus (+ minimus)", layer: "muscle", files: ["FMA22459", "FMA43886"], kb: 4465, link: { module: "nerves", topic: "obturator" }, match: ["adductor magnus", "re:adductor (longus|longus, brevis),? (and )?magnus", "adductors"] },
  { id: "gracilis", rg: "ll", name: "Gracilis", layer: "muscle", files: ["FMA43883"], kb: 2405, link: { module: "nerves", topic: "obturator" }, match: ["gracilis"] },
  { id: "sartorius", rg: "ll", name: "Sartorius", layer: "muscle", files: ["FMA22354"], kb: 2559, link: { module: "spaces", topic: "adductor-canal" }, match: ["sartorius"] },
  { id: "rectus-femoris", rg: "ll", name: "Rectus femoris", layer: "muscle", files: ["FMA38928"], kb: 4052, link: { module: "nerves", topic: "femoral" }, match: ["rectus femoris", "quadriceps"] },
  { id: "vastus-lateralis", rg: "ll", name: "Vastus lateralis", layer: "muscle", files: ["FMA38930"], kb: 4666, link: { module: "nerves", topic: "femoral" }, match: ["vastus lateralis", "quadriceps"] },
  { id: "vastus-medialis", rg: "ll", name: "Vastus medialis", layer: "muscle", files: ["FMA38932"], kb: 3213, link: { module: "spaces", topic: "adductor-canal" }, match: ["vastus medialis", "quadriceps"] },
  { id: "vastus-intermedius", rg: "ll", name: "Vastus intermedius", layer: "muscle", files: ["FMA38934"], kb: 3020, link: { module: "nerves", topic: "femoral" }, match: ["vastus intermedius", "quadriceps"] },
  { id: "biceps-femoris", rg: "ll", name: "Biceps femoris (long + short head)", layer: "muscle", files: ["FMA45888", "FMA45891"], kb: 4813, link: { module: "nerves", topic: "sciatic" }, match: ["biceps femoris", "hamstrings", "hamstring"] },
  { id: "semitendinosus", rg: "ll", name: "Semitendinosus", layer: "muscle", files: ["FMA22358"], kb: 2126, link: { module: "nerves", topic: "sciatic" }, match: ["semitendinosus", "hamstrings", "hamstring"] },
  { id: "semimembranosus", rg: "ll", name: "Semimembranosus", layer: "muscle", files: ["FMA22448"], kb: 3640, link: { module: "nerves", topic: "sciatic" }, match: ["semimembranosus", "hamstrings", "hamstring"] },
  { id: "gastrocnemius", rg: "ll", name: "Gastrocnemius (both heads)", layer: "muscle", files: ["FMA45957", "FMA45960"], kb: 5559, link: { module: "clinical", topic: "achilles" }, match: ["gastrocnemius", "gastroc"] },
  { id: "soleus", rg: "ll", name: "Soleus", layer: "muscle", files: ["FMA22558"], kb: 3348, link: { module: "clinical", topic: "achilles" }, match: ["soleus"] },
  { id: "plantaris", rg: "ll", name: "Plantaris", layer: "muscle", files: ["FMA22560"], kb: 2295, link: { module: "clinical", topic: "achilles" }, match: ["plantaris"] },
  { id: "popliteus", rg: "ll", name: "Popliteus", layer: "muscle", files: ["FMA22591"], kb: 558, link: { module: "spaces", topic: "popliteal" }, match: ["popliteus"] },
  { id: "tibialis-anterior", rg: "ll", name: "Tibialis anterior", layer: "muscle", files: ["FMA22544"], kb: 1753, link: { module: "nerves", topic: "deep-fibular" }, match: ["tibialis anterior"] },
  { id: "ehl", rg: "ll", name: "Extensor hallucis longus", layer: "muscle", files: ["FMA22546"], kb: 1162, link: { module: "nerves", topic: "deep-fibular" }, match: ["extensor hallucis longus", "EHL"] },
  { id: "edl", rg: "ll", name: "Extensor digitorum longus", layer: "muscle", files: ["FMA22548"], kb: 3055, link: { module: "nerves", topic: "deep-fibular" }, match: ["extensor digitorum longus", "EDL"] },
  { id: "fibularis-tertius", rg: "ll", name: "Fibularis tertius", layer: "muscle", files: ["FMA22550"], kb: 308, link: { module: "nerves", topic: "deep-fibular" }, match: ["fibularis tertius"] },
  { id: "fibularis-longus", rg: "ll", name: "Fibularis longus", layer: "muscle", files: ["FMA22552"], kb: 2842, link: { module: "nerves", topic: "superficial-fibular" }, match: ["fibularis longus", "peroneus longus", "fibularis muscles", "evertors"] },
  { id: "fibularis-brevis", rg: "ll", name: "Fibularis brevis", layer: "muscle", files: ["FMA22554"], kb: 1744, link: { module: "nerves", topic: "superficial-fibular" }, match: ["fibularis brevis", "re:fibularis longus( and |/)brevis", "fibularis muscles", "evertors"] },
  { id: "tibialis-posterior", rg: "ll", name: "Tibialis posterior", layer: "muscle", files: ["FMA65018"], kb: 2951, link: { module: "spaces", topic: "tarsal-tunnel" }, match: ["tibialis posterior"] },
  { id: "fdl", rg: "ll", name: "Flexor digitorum longus", layer: "muscle", files: ["FMA65016"], kb: 3413, link: { module: "spaces", topic: "tarsal-tunnel" }, match: ["flexor digitorum longus", "FDL"] },
  { id: "fhl", rg: "ll", name: "Flexor hallucis longus", layer: "muscle", files: ["FMA65014"], kb: 2874, link: { module: "spaces", topic: "tarsal-tunnel" }, match: ["flexor hallucis longus", "FHL"] },
  { id: "edb", rg: "ll", name: "Extensor digitorum brevis", layer: "muscle", files: ["FMA51142"], kb: 1573, link: { module: "nerves", topic: "deep-fibular" }, match: ["extensor digitorum brevis", "EDB"] },
  { id: "ehb", rg: "ll", name: "Extensor hallucis brevis", layer: "muscle", files: ["FMA51144"], kb: 548, link: { module: "nerves", topic: "deep-fibular" }, match: ["extensor hallucis brevis", "EHB"] },
  { id: "abductor-hallucis", rg: "ll", name: "Abductor hallucis", layer: "muscle", files: ["FMA37459"], kb: 837, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["abductor hallucis", "intrinsic"] },
  { id: "fdb", rg: "ll", name: "Flexor digitorum brevis", layer: "muscle", files: ["FMA37461"], kb: 1589, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["flexor digitorum brevis", "intrinsic"] },
  { id: "adm-foot", rg: "ll", name: "Abductor digiti minimi (foot)", layer: "muscle", files: ["FMA37463"], kb: 646, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["abductor digiti minimi", "intrinsic"] },
  { id: "fdmb-foot", rg: "ll", name: "Flexor digiti minimi brevis (foot)", layer: "muscle", files: ["FMA37471", "FMA86034"], kb: 362, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["flexor digiti minimi", "intrinsic"] },
  { id: "fhb", rg: "ll", name: "Flexor hallucis brevis", layer: "muscle", files: ["FMA45971", "FMA45973"], kb: 910, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["flexor hallucis brevis", "intrinsic"] },
  { id: "adductor-hallucis", rg: "ll", name: "Adductor hallucis", layer: "muscle", files: ["FMA46018", "FMA46020"], kb: 666, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["adductor hallucis", "intrinsic"] },
  { id: "lumbricals-foot", rg: "ll", name: "Lumbricals of the foot (set)", layer: "muscle", files: ["FMA37717", "FMA37719", "FMA37485", "FMA37483"], kb: 717, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["lumbricals", "intrinsic"] },
  { id: "plantar-interossei", rg: "ll", name: "Plantar interossei (set)", layer: "muscle", files: ["FMA37745", "FMA37743", "FMA37741"], kb: 619, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["plantar interossei", "interossei", "intrinsic"] },
  { id: "dorsal-interossei-foot", rg: "ll", name: "Dorsal interossei of the foot (set)", layer: "muscle", files: ["FMA74140"], kb: 839, link: { module: "lesions", topic: "tarsal-tunnel-l" }, match: ["dorsal interossei", "interossei", "intrinsic"] },
  { id: "inguinal-ligament", rg: "ll", name: "Inguinal ligament (ligament)", layer: "muscle", files: ["FMA21964"], kb: 589, link: { module: "clinical", topic: "femoral-hernia" }, match: ["inguinal ligament"] },
  { id: "long-plantar-ligament", rg: "ll", name: "Long plantar ligament (ligament)", layer: "muscle", files: ["FMA44249"], kb: 1731, link: { module: "flow", topic: "plantar" }, match: ["long plantar ligament"] },
  { id: "common-iliac-a", rg: "ll", name: "Common iliac artery", layer: "artery", files: ["FMA14765"], kb: 43, link: { module: "flow", topic: "cruciate" }, match: ["common iliac artery", "common iliac a."] },
  { id: "external-iliac-a", rg: "ll", name: "External iliac artery", layer: "artery", files: ["FMA18806"], kb: 65, link: { module: "spaces", topic: "femoral-triangle" }, match: ["external iliac", "external iliac a."] },
  { id: "internal-iliac-a", rg: "ll", name: "Internal iliac artery", layer: "artery", files: ["FMA18809"], kb: 22, link: { module: "flow", topic: "cruciate" }, match: ["internal iliac", "internal iliac a."] },
  { id: "common-iliac-v", rg: "ll", name: "Common iliac vein", layer: "vein", files: ["FMA21387"], kb: 43, link: { module: "clinical", topic: "varicose" }, match: ["common iliac vein", "common iliac v."] },
  { id: "external-iliac-v", rg: "ll", name: "External iliac vein", layer: "vein", files: ["FMA18885"], kb: 64, link: { module: "spaces", topic: "femoral-triangle" }, match: ["external iliac vein", "external iliac v."] },
  { id: "internal-iliac-v", rg: "ll", name: "Internal iliac vein", layer: "vein", files: ["FMA18887"], kb: 25, link: { module: "flow", topic: "cruciate" }, match: ["internal iliac vein", "internal iliac v."] },
  /* Nerves: BodyParts3D has none, so these are drawn as tubes through landmark points.
     schematic: true = no mesh file; the viewer builds the tube. r = tube radius in mm.
     path: [bone id, x, y, z] = a point given as fractions of that bone's bounding box
     (BodyParts3D frame: x right-to-left, y front-to-back, z up), so it follows the bone model.
     lesions: lesion ids (Lesion Simulator) that injure this nerve; lit up in lesion mode. */
  { id: "n-lat-cord", name: "Lateral cord (brachial plexus)", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.6, link: { module: "lesions", topic: "lat-cord" }, lesions: ["lat-cord"], match: ["lateral cord"],
    path: [["clavicle", 0.432, 0.62, 0.086], ["scapula", 0.445, 0.127, 0.62], ["scapula", 0.173, 0.155, 0.43]] },
  { id: "n-post-cord", name: "Posterior cord (brachial plexus)", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.6, link: { module: "lesions", topic: "post-cord" }, lesions: ["post-cord"], match: ["posterior cord"],
    path: [["scapula", 0.7, 0.282, 0.81], ["scapula", 0.427, 0.3, 0.608], ["scapula", 0.173, 0.318, 0.43]] },
  { id: "n-med-cord", name: "Medial cord (brachial plexus)", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.6, link: { module: "lesions", topic: "med-cord" }, lesions: ["med-cord"], match: ["medial cord"],
    path: [["scapula", 0.736, 0.218, 0.759], ["scapula", 0.464, 0.227, 0.544], ["scapula", 0.218, 0.227, 0.386]] },
  { id: "n-musculocutaneous", name: "Musculocutaneous nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 1.8, link: { module: "nerves", topic: "musculocutaneous" }, lesions: ["erb","lat-cord","root-c5","mc-l"], match: ["musculocutaneous"],
    path: [["scapula", 0.173, 0.155, 0.43], ["scapula", 0.009, 0.064, 0.209], ["humerus", 0.564, -0.06, 0.423], ["humerus", 0.366, -0.02, 0.195], ["humerus", 0.168, 0.04, 0.049], ["radius", 0.583, 0.358, 0.803], ["radius", 0.3, 0.358, 0.454]] },
  { id: "n-axillary", name: "Axillary nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 1.8, link: { module: "nerves", topic: "axillary" }, lesions: ["erb","post-cord","root-c5","axillary-neck"], match: ["axillary nerve","re:axillary n\\."],
    path: [["scapula", 0.173, 0.318, 0.43], ["scapula", 0.009, 0.445, 0.354], ["humerus", 0.515, 1.1, 0.684], ["humerus", 0.317, 0.78, 0.694], ["humerus", 0.337, 0.24, 0.71]] },
  { id: "n-radial", name: "Radial nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2, link: { module: "nerves", topic: "radial" }, lesions: ["erb","post-cord","radial-groove","pin"], match: ["radial nerve","re:radial n\\."],
    path: [["scapula", 0.173, 0.318, 0.43], ["humerus", 0.713, 0.94, 0.586], ["humerus", 0.465, 1.14, 0.423], ["humerus", 0.267, 1.08, 0.261], ["humerus", 0.099, 0.64, 0.13], ["humerus", 0.02, 0.24, 0.033], ["radius", 0.467, 0.433, 0.629], ["radius", 0.25, 0.328, 0.279], ["radius", 0.083, 0.134, 0.061]] },
  { id: "n-median", name: "Median nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2, link: { module: "nerves", topic: "median" }, lesions: ["klumpke","lat-cord","med-cord","root-t1","median-prox","cts"], match: ["median nerve","re:median n\\."],
    path: [["scapula", 0.173, 0.173, 0.399], ["humerus", 0.713, 0.22, 0.456], ["humerus", 0.594, 0.2, 0.228], ["humerus", 0.366, 0.1, 0.033], ["radius", 0.75, 0.418, 0.629], ["radius", 0.567, 0.328, 0.279], ["capitate", 0.625, 0.118, 0.783], ["mc3", 0.55, 0.167, 0.677]] },
  { id: "n-ulnar", name: "Ulnar nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2, link: { module: "nerves", topic: "ulnar" }, lesions: ["klumpke","med-cord","root-t1","ulnar-elbow","guyon"], match: ["ulnar nerve","re:ulnar n\\."],
    path: [["scapula", 0.218, 0.227, 0.386], ["humerus", 0.733, 0.54, 0.456], ["humerus", 0.673, 0.84, 0.228], ["humerus", 0.594, 1.14, 0.065], ["ulna", 0.843, 0.625, 0.746], ["radius", 0.967, 0.537, 0.454], ["radius", 0.733, 0.179, 0.105], ["mc5", 0.4, 0.32, 1.2], ["mc5", 0.3, -0.04, 0.6]] },
  { id: "n-femoral", rg: "ll", name: "Femoral nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.4, link: { module: "nerves", topic: "femoral" }, lesions: ["femoral-l"], match: ["femoral nerve","re:femoral n\\."],
    path: [["hip-bone", 0.555, 0.449, 0.87], ["hip-bone", 0.438, 0.268, 0.63], ["hip-bone", 0.359, 0.087, 0.438], ["hip-bone", 0.32, 0.145, 0.197], ["femur", 0.563, 0.013, 0.675], ["femur", 0.652, 0.187, 0.425], ["femur", 0.848, 0.453, 0.061], ["tibia", 0.882, 0.424, 0.549], ["tibia", 0.882, 0.47, 0.116]] },
  { id: "n-obturator", rg: "ll", name: "Obturator nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2, link: { module: "nerves", topic: "obturator" }, lesions: ["obturator-l"], match: ["obturator nerve","re:obturator n\\."],
    path: [["hip-bone", 0.633, 0.594, 0.822], ["hip-bone", 0.594, 0.413, 0.534], ["hip-bone", 0.594, 0.246, 0.303], ["hip-bone", 0.539, 0.246, 0.101], ["femur", 0.777, 0.187, 0.675], ["femur", 0.804, 0.32, 0.493]] },
  { id: "n-sciatic", rg: "ll", name: "Sciatic nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 3.2, link: { module: "nerves", topic: "sciatic" }, lesions: ["sciatic-l","l5-radic"], match: ["sciatic"],
    path: [["hip-bone", 0.594, 0.884, 0.702], ["hip-bone", 0.398, 0.942, 0.495], ["hip-bone", 0.281, 0.87, 0.269], ["femur", 0.429, 0.853, 0.675], ["femur", 0.473, 0.907, 0.357], ["femur", 0.563, 1.013, 0.152]] },
  { id: "n-tibial", rg: "ll", name: "Tibial nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.4, link: { module: "nerves", topic: "tibial" }, lesions: ["sciatic-l","l5-radic","tarsal-tunnel-l"], match: ["tibial nerve","re:tibial n\\."],
    path: [["femur", 0.563, 1.013, 0.152], ["femur", 0.598, 1.173, 0.039], ["tibia", 0.513, 1.03, 0.78], ["tibia", 0.487, 0.879, 0.549], ["tibia", 0.566, 0.879, 0.231], ["talus", 1.024, 0.982, 0.857], ["talus", 0.902, 0.86, 0], ["calcaneus", 0.609, 0.137, 0.34]] },
  { id: "n-common-fibular", rg: "ll", name: "Common fibular nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 2.2, link: { module: "nerves", topic: "common-fibular" }, lesions: ["sciatic-l","l5-radic","common-fibular"], match: ["common fibular","common peroneal"],
    path: [["femur", 0.563, 1.013, 0.152], ["femur", 0.357, 1.04, 0.061], ["fibula", 0.147, 0.875, 0.983], ["fibula", -0.088, 0.375, 0.926], ["tibia", -0.066, 0.379, 0.853]] },
  { id: "n-deep-fibular", rg: "ll", name: "Deep fibular nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 1.7, link: { module: "nerves", topic: "deep-fibular" }, lesions: ["sciatic-l","l5-radic","common-fibular","deep-fibular-l"], match: ["deep fibular","deep peroneal"],
    path: [["tibia", -0.066, 0.379, 0.853], ["tibia", 0.171, 0.439, 0.694], ["tibia", 0.25, 0.424, 0.405], ["tibia", 0.382, 0.273, 0.101], ["talus", 0.463, -0.088, 0.486], ["mt2", 1.176, 0.735, 0.75], ["mt2", 1.059, 0.294, 0.458]] },
  { id: "n-superficial-fibular", rg: "ll", name: "Superficial fibular nerve", layer: "nerve", schematic: true, files: [], kb: 0, r: 1.7, link: { module: "nerves", topic: "superficial-fibular" }, lesions: ["sciatic-l","l5-radic","common-fibular","sup-fibular-l"], match: ["superficial fibular","superficial peroneal"],
    path: [["tibia", -0.066, 0.379, 0.853], ["fibula", 0.147, 0.313, 0.741], ["fibula", 0.265, 0.375, 0.456], ["tibia", 0.039, 0.348, 0.202], ["tibia", 0.171, 0.045, 0.029], ["mt2", 0, 0.735, 0.833]] },
  /* Main limb arteries and their veins that BodyParts3D lacks: schematic tubes, same format
     as the nerves above (no lesions list). Veins run alongside their artery. */
  { id: "axillary-a", name: "Axillary artery", layer: "artery", schematic: true, files: [], kb: 0, r: 2.6, link: { module: "spaces", topic: "axilla" }, match: ["axillary artery","re:axillary a\\."],
    path: [["clavicle", 0.489, 0.44, 0.486], ["scapula", 0.518, 0.064, 0.671], ["scapula", 0.191, 0.136, 0.418], ["scapula", 0.082, 0.1, 0.241]] },
  { id: "brachial-a", name: "Brachial artery", layer: "artery", schematic: true, files: [], kb: 0, r: 2.3, link: { module: "spaces", topic: "cubital" }, match: ["brachial artery","re:brachial a\\."],
    path: [["scapula", 0.082, 0.1, 0.241], ["humerus", 0.713, 0.1, 0.472], ["humerus", 0.574, 0.02, 0.228], ["ulna", 0.941, 0.25, 0.988], ["ulna", 0.706, 0.25, 0.835]] },
  { id: "radial-a", name: "Radial artery", layer: "artery", schematic: true, files: [], kb: 0, r: 1.6, link: { module: "flow", topic: "wrist" }, match: ["radial artery","re:radial a\\."],
    path: [["ulna", 0.706, 0.25, 0.835], ["radius", 0.75, 0.358, 0.607], ["radius", 0.4, 0.254, 0.236], ["radius", 0.167, 0.134, 0.052], ["radius", -0.067, 0.09, -0.044], ["mc3", -0.45, 0.367, 0.908]] },
  { id: "ulnar-a", name: "Ulnar artery", layer: "artery", schematic: true, files: [], kb: 0, r: 1.7, link: { module: "flow", topic: "wrist" }, match: ["ulnar artery","re:ulnar a\\."],
    path: [["ulna", 0.706, 0.25, 0.835], ["ulna", 0.627, 0.3, 0.585], ["radius", 0.867, 0.358, 0.279], ["radius", 0.767, 0.06, 0.061], ["mc5", 0.55, 0.2, 1.164], ["mc5", 0.45, -0.04, 0.964]] },
  { id: "sup-palmar-arch", name: "Superficial palmar arch", layer: "artery", schematic: true, files: [], kb: 0, r: 1.2, link: { module: "flow", topic: "wrist" }, match: ["superficial palmar arch"],
    path: [["mc5", 0.45, -0.04, 0.964], ["mc5", 0.1, -0.44, 0.6], ["mc3", 0.55, -0.567, 0.523], ["mc3", -0.45, -0.3, 0.662]] },
  { id: "deep-palmar-arch", name: "Deep palmar arch", layer: "artery", schematic: true, files: [], kb: 0, r: 1.2, link: { module: "flow", topic: "wrist" }, match: ["deep palmar arch"],
    path: [["mc3", -0.45, 0.367, 0.908], ["mc3", 0.25, 0.167, 0.846], ["mc3", 1.05, 0.133, 0.846], ["mc5", 0.3, 0.32, 0.909]] },
  { id: "axillary-v", name: "Axillary vein", layer: "vein", schematic: true, files: [], kb: 0, r: 3, link: { module: "spaces", topic: "axilla" }, match: ["axillary vein","re:axillary v\\."],
    path: [["clavicle", 0.453, 0.38, 0.429], ["scapula", 0.609, 0.009, 0.658], ["scapula", 0.282, 0.082, 0.405], ["scapula", 0.173, 0.045, 0.228]] },
  { id: "brachial-v", name: "Brachial veins", layer: "vein", schematic: true, files: [], kb: 0, r: 1.8, link: { module: "spaces", topic: "cubital" }, match: ["re:brachial veins?","re:brachial v\\."],
    path: [["scapula", 0.136, 0.055, 0.241], ["humerus", 0.772, 0, 0.472], ["humerus", 0.634, -0.08, 0.228], ["ulna", 1.059, 0.188, 0.988], ["ulna", 0.824, 0.188, 0.835]] },
  { id: "radial-v", name: "Radial veins", layer: "vein", schematic: true, files: [], kb: 0, r: 1.2, link: { module: "flow", topic: "wrist" }, match: ["re:radial veins?"],
    path: [["ulna", 0.804, 0.2, 0.835], ["radius", 0.833, 0.299, 0.607], ["radius", 0.483, 0.194, 0.236], ["radius", 0.25, 0.075, 0.052]] },
  { id: "ulnar-v", name: "Ulnar veins", layer: "vein", schematic: true, files: [], kb: 0, r: 1.2, link: { module: "flow", topic: "wrist" }, match: ["re:ulnar veins?"],
    path: [["ulna", 0.608, 0.2, 0.835], ["radius", 0.983, 0.358, 0.629], ["radius", 0.783, 0.299, 0.279], ["radius", 0.683, 0, 0.061]] },
  { id: "femoral-a", rg: "ll", name: "Femoral artery", layer: "artery", schematic: true, files: [], kb: 0, r: 3, link: { module: "spaces", topic: "femoral-triangle" }, match: ["femoral artery","re:femoral a\\.","superficial femoral"],
    path: [["hip-bone", 0.641, -0.022, 0.327], ["hip-bone", 0.57, 0.087, 0.149], ["femur", 0.67, -0.027, 0.675], ["femur", 0.616, 0.16, 0.448], ["femur", 0.58, 0.48, 0.243]] },
  { id: "popliteal-a", rg: "ll", name: "Popliteal artery", layer: "artery", schematic: true, files: [], kb: 0, r: 2.8, link: { module: "spaces", topic: "popliteal" }, match: ["popliteal artery","re:popliteal a\\."],
    path: [["femur", 0.58, 0.48, 0.243], ["femur", 0.58, 0.853, 0.152], ["femur", 0.625, 1.067, 0.061], ["tibia", 0.539, 0.985, 0.925], ["tibia", 0.513, 0.833, 0.809]] },
  { id: "ant-tibial-a", rg: "ll", name: "Anterior tibial artery", layer: "artery", schematic: true, files: [], kb: 0, r: 1.8, link: { module: "flow", topic: "knee" }, match: ["anterior tibial artery","re:anterior tibial a\\."],
    path: [["tibia", 0.513, 0.833, 0.809], ["tibia", 0.25, 0.561, 0.757], ["tibia", 0.303, 0.348, 0.462], ["tibia", 0.408, 0.197, 0.116], ["tibia", 0.5, 0.076, -0.014]] },
  { id: "dorsalis-pedis-a", rg: "ll", name: "Dorsalis pedis artery", layer: "artery", schematic: true, files: [], kb: 0, r: 1.5, link: { module: "flow", topic: "plantar" }, match: ["dorsalis pedis"],
    path: [["tibia", 0.5, 0.076, -0.014], ["mt2", 1.294, 0.956, 0.917], ["mt2", 1.176, 0.662, 0.75], ["mt2", 1.059, 0.441, 0.625]] },
  { id: "post-tibial-a", rg: "ll", name: "Posterior tibial artery", layer: "artery", schematic: true, files: [], kb: 0, r: 1.9, link: { module: "spaces", topic: "tarsal-tunnel" }, match: ["posterior tibial artery","re:posterior tibial a\\."],
    path: [["tibia", 0.513, 0.833, 0.809], ["tibia", 0.592, 0.727, 0.549], ["tibia", 0.684, 0.742, 0.231], ["tibia", 0.882, 0.894, 0.017], ["talus", 1.024, 0.719, 0], ["calcaneus", 0.761, 0.055, 0.32]] },
  { id: "femoral-v", rg: "ll", name: "Femoral vein", layer: "vein", schematic: true, files: [], kb: 0, r: 3.4, link: { module: "spaces", topic: "femoral-triangle" }, match: ["femoral vein","re:femoral v\\."],
    path: [["hip-bone", 0.727, -0.007, 0.327], ["hip-bone", 0.641, 0.116, 0.149], ["femur", 0.732, 0.04, 0.675], ["femur", 0.661, 0.253, 0.448], ["femur", 0.607, 0.587, 0.243]] },
  { id: "popliteal-v", rg: "ll", name: "Popliteal vein", layer: "vein", schematic: true, files: [], kb: 0, r: 3, link: { module: "spaces", topic: "popliteal" }, match: ["popliteal vein","re:popliteal v\\."],
    path: [["femur", 0.607, 0.56, 0.243], ["femur", 0.545, 0.933, 0.152], ["femur", 0.589, 1.147, 0.061], ["tibia", 0.487, 1.076, 0.925], ["tibia", 0.461, 0.924, 0.809]] },
  { id: "ant-tibial-v", rg: "ll", name: "Anterior tibial veins", layer: "vein", schematic: true, files: [], kb: 0, r: 1.3, link: { module: "flow", topic: "knee" }, match: ["re:anterior tibial veins?"],
    path: [["tibia", 0.513, 0.924, 0.809], ["tibia", 0.316, 0.606, 0.757], ["tibia", 0.368, 0.394, 0.462], ["tibia", 0.474, 0.242, 0.116], ["talus", 0.61, -0.07, 0.571]] },
  { id: "post-tibial-v", rg: "ll", name: "Posterior tibial veins", layer: "vein", schematic: true, files: [], kb: 0, r: 1.4, link: { module: "spaces", topic: "tarsal-tunnel" }, match: ["re:posterior tibial veins?"],
    path: [["tibia", 0.513, 0.924, 0.809], ["tibia", 0.645, 0.803, 0.549], ["tibia", 0.737, 0.818, 0.231], ["tibia", 0.934, 0.97, 0.017], ["talus", 1.122, 0.807, 0], ["calcaneus", 0.848, 0.123, 0.32]] }
];

const stlUrl = file => BP3D_BASE + file + ".stl";

/* ids of structures named in a piece of text. Bracketed asides that say "spared" are skipped,
   so "ECU (ECRL/ECRB spared)" matches ECU only. */
const RX = new Map();
function namedIn(text) {
  text = String(text).replace(/\([^)]*spared[^)]*\)/gi, " ");
  const list = g.DATA.STRUCTURES_3D || STRUCTURES_3D; // the app swaps in the current region's list
  return list.filter(s => s.match.some(m => {
    if (!RX.has(m)) {
      const re = m.startsWith("re:"), caps = !re && m === m.toUpperCase();
      const body = re ? "(?:" + m.slice(3) + ")" : m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      RX.set(m, new RegExp("(^|[^A-Za-z])" + body + "(?![A-Za-z])", caps ? "" : "i"));
    }
    return RX.get(m).test(text);
  })).map(s => s.id);
}

/* Compressed models built by tools/glb (one .glb per region + layer, mesh names = ids).
   models/manifest.json lists each file's size and content hash; the hash goes in the URL so
   a rebuilt file is downloaded again. Network first for the manifest, cached copy offline. */
const GLB_CACHE = "al3d-glb-v1";
let manifestP = null;
function modelManifest() {
  if (!manifestP) manifestP = (async () => {
    const url = new URL("models/manifest.json", location.href).href;
    let cache = null; try { cache = await caches.open(GLB_CACHE); } catch (e) {}
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      if (cache) { try { await cache.put(url, res.clone()); } catch (e) {} }
      return await res.json();
    } catch (e) {
      const hit = cache && await cache.match(url);
      if (hit) return hit.json();
      manifestP = null; throw e;
    }
  })();
  return manifestP;
}
const groupKey = s => (s.rg || "ul") + "-" + (s.schematic ? "bone" : s.layer); // tubes are placed on the bones
const glbUrl = (key, man) => new URL(`models/${key}.glb?v=${man.files[key].hash}`, location.href).href;
/* KB to download for these structures: { total, todo } (todo = not yet saved on the device) */
async function modelKB(list) {
  const man = await modelManifest();
  let keys = new Set(); try { keys = new Set((await (await caches.open(GLB_CACHE)).keys()).map(r => r.url)); } catch (e) {}
  const groups = [...new Set(list.map(groupKey))].filter(k => man.files[k]);
  const sum = gs => gs.reduce((a, k) => a + man.files[k].kb, 0);
  return { total: sum(groups), todo: sum(groups.filter(k => !keys.has(glbUrl(k, man)))) };
}

g.DATA = g.DATA || {};
Object.assign(g.DATA, { BP3D_BASE, LAYERS_3D, STRUCTURES_3D, stlUrl, namedIn3D: namedIn, GLB_CACHE, modelManifest, groupKey, glbUrl, modelKB });
})(window);
