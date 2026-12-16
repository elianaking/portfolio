/* =====================================================================
   main.js: shared by every page of the portfolio
   ---------------------------------------------------------------------
   Section A holds all your content. Everything below it is behavior.
   Each page tells this script which page it is with <body data-page="...">.
   ===================================================================== */
(() => {
'use strict';

/* =====================================================================
   A. CONTENT: edit your work here
   ---------------------------------------------------------------------
   Images: put files in an "images" folder next to the HTML pages, using
   the paths below (or change the paths). Until a file exists, a labeled
   placeholder frame shows instead. "ar" is the image's aspect ratio.
   ===================================================================== */
const SITE = {
  email: 'elianakingdesign@outlook.com',
  linkedin: 'https://www.linkedin.com/in/eliana-kingid',
  instagram: 'https://www.instagram.com/eyk.art/',
  instagramHandle: '@eyk.art',
  resume: 'Eliana_King_Resume.pdf',   // your resume PDF, next to the HTML pages
  heroPhoto: { src: 'images/eliana.jpg', alt: 'Eliana King smiling on the beach at sunset, leaning on a lifeguard stand', label: 'Your photo', ar: [4, 5] },
};

/* PLACEHOLDER PROJECTS: swap in your real ones.
   featured: true  → shows on the home page.
   featured: false → hidden from the home page, but still reachable through
                     "Next project" inside a case study.
   Case study images are expected at images/<slug>/process-1.jpg … and
   images/<slug>/outcome-1.jpg, outcome-2.jpg, outcome-3.jpg. */
const PROJECTS = [
  {
    // REAL PROJECT
    slug: 'ufp', featured: true,
    title: 'UFP Tradeshow Showpiece',
    summary: "A squeezable whale that shows off UFP's manufacturing processes in the palm of your hand.",
    tags: ['CAD', 'Tooling', 'Manufacturing'],
    context: 'CAD Internship, UFP Technologies',
    role: 'CAD Intern', timeline: 'May to August', team: 'Intern team',
    cover: 'images/ufp/cover.jpg', coverAlt: 'A clear blue whale filled with foam, resting in an open hand, with an inflated blowhole and a hot-stamped tail',
    // Optional on any project: a short "about the company" note shown first
    about: { title: 'About UFP', text: 'UFP Technologies designs and custom-manufactures engineered components and specialty packaging, mainly for the medical device market, with additional customers in aerospace and defense, automotive, and industrial markets. Founded in 1963 and headquartered in Newburyport, Massachusetts, it runs 20+ facilities worldwide, specializing in foam fabrication, thermoforming, RF welding, and custom tooling.' },
    overview: "UFP Technologies wanted a small, eye-catching showpiece for an upcoming tradeshow, something functional that shows off what its plants can do. As a CAD intern, I worked with the intern team to research UFP's core capabilities and bring them together in a playful whale that fits in your hand. Squeeze its tail, and the blowhole inflates.",
    // Optional on any project: a checklist, a goals list, and a "next time" section
    requirements: ['Showcase at least two core competencies', 'Use at least three materials', 'Keep the footprint under 4" × 4"', 'Embed the UFP logo'],
    goals: [
      'Get more proficient in SolidWorks and practice clear, manufacturable 2D drawings, including dimensioning, section views, and BOMs.',
      'Learn design for manufacturability and how choices made in CAD affect real production.',
      'Build real connections with my mentor and team by asking good questions and seeking feedback often.',
    ],
    // Steps with "groups" show a labeled gallery; click any image to enlarge it.
    // img: [file name in images/ufp, caption]
    process: [
      { title: 'Initial ideas', text: 'We started with four directions, each pairing a playful form with processes UFP already runs: a layered fidget, a turtle squishy, a wobbly creature, and Uic-Fac-Poe, a tic-tac-toe set with its own bag. All four were rendered in Vizcom.',
        groups: [{ images: [['idea-fidget', 'UFP fidget'], ['idea-turtle', 'Turtle squishy'], ['idea-wobbly', 'Wobbly creature'], ['idea-uicfacpoe', 'Uic-Fac-Poe']] }] },
      { title: 'Concept reevaluation', text: 'We chose the whale: a foam tail that works as a pump, pushing air through tubing and a check valve to inflate the blowhole. Quick AI renders tested the idea, then I worked out the proportions in CAD and sketched how the parts would come together.',
        groups: [
          { title: 'Quick AI renders', images: [['concept-cutaway', 'Cutaway of the pump system'], ['concept-render', 'First look at the form']] },
          { title: 'Finding proportions in CAD', images: [['concept-cad', 'Body profile in SolidWorks'], ['concept-whiteboard', 'Whiteboard build plan'], ['concept-cad-whale', 'Whale model'], ['concept-section', 'Section study']] },
        ] },
      { title: 'Tooling design', text: 'I designed the tooling in SolidWorks, with a set of tools for every process the whale needed: forming, sealing, stamping, and cutting.',
        groups: [
          { title: 'Vacuum forming molds', images: [['tool-body-mold', 'Whale body mold'], ['tool-body-mold-mirror', 'Whale body mold, mirror'], ['tool-tube-mold', 'Tube channel mold'], ['tool-tube-mold-mirror', 'Tube channel mold, mirror']] },
          { title: 'Sealing dies', images: [['tool-blowhole-seal', 'Blowhole perimeter seal'], ['tool-blowhole-seal-top', 'Blowhole perimeter seal, top'], ['tool-tail-seal', 'Tail and check valve perimeter seal'], ['tool-tail-seal-top', 'Tail and check valve perimeter seal, top']] },
          { title: 'Magnesium dies', images: [['tool-body-mag-die', 'Body sealing die'], ['tool-tail-text-mag-die', 'Tail text die face']] },
          { title: 'Die cuts', images: [['tool-foam-die-cut', 'Tail foam die cut'], ['tool-final-die-cut', 'Final die cut']] },
          { title: 'Panel cuts', images: [['tool-tail-panel-cut', 'Tail panel cut'], ['tool-blowhole-panel-cut', 'Blowhole panel cut']] },
        ] },
      { title: 'The pivot', text: 'We first trialed compression molding the body in closed-cell foam in Chicopee, but the parts came out inconsistent: the foam heated unevenly and the tubing channel would not form cleanly. So we switched to vacuum forming the whale halves, I designed magnesium dies to perimeter-seal each half together, keeping the original foam look, and we 3D printed new molds for forming.',
        groups: [{ images: [['pivot-compression', 'Compression molding trial'], ['pivot-foam', 'Compression-molded foam half'], ['pivot-mold', 'New 3D-printed forming mold']] }] },
      { title: 'Fabrication', text: 'Each whale took more than a dozen steps, from cutting and stamping the film to forming, sealing, stuffing, and gluing it together.',
        groups: [
          { title: 'Material prep', images: [['fab-panel-blowhole', 'Panel cutting, blowhole'], ['fab-die-cut-foam', 'Die cutting the foam'], ['fab-panel-tail', 'Panel cutting, tail']] },
          { title: 'Hot stamping', images: [['fab-hot-stamp-foil', 'Hot stamping setup'], ['fab-hot-stamp', 'Stamped tail text']] },
          { title: 'Vacuum forming', images: [['fab-vac-body', 'Forming the body'], ['fab-vac-tube', 'Forming the tube channels'], ['fab-vac-tail', 'Formed tail film'], ['fab-vac-half', 'Formed body half']] },
          { title: 'Sealing', images: [['fab-seal-release', 'Release valve seal'], ['fab-seal-blowhole', 'Perimeter seal, blowhole'], ['fab-seal-body', 'Perimeter seal, body'], ['fab-seal-tube', 'Tube seal, blowhole and tail'], ['fab-seal-tail', 'Perimeter seal, tail'], ['fab-seal-bar', 'Bar seal']] },
          { title: 'Final cut and stuffing', images: [['fab-final-cut', 'Final cut die'], ['fab-stuffing', 'Stuffing the halves'], ['fab-stuffed', 'Stuffed body shell']] },
        ] },
    ],
    // Optional on any project: an order-of-operations strip and a materials list
    operations: [
      ['Panel cutting', 'Tail and blowhole'], ['Hot stamp', 'Tail'], ['Vacuum form', 'Tail'], ['Release valve seal', 'Blowhole'],
      ['Tube seal', 'Blowhole and tail'], ['Perimeter cut', 'Blowhole'], ['Perimeter seal', 'Foam into tail'], ['Perimeter cut', 'Tail'],
      ['Pivot', 'Compression molding to vacuum forming', true], ['Vacuum form', 'Whale bodies'], ['Perimeter seal', 'Bodies'],
      ['Stuff body shells', ''], ['Glue halves together', 'With the tube seal subassembly'],
    ],
    materials: {
      'Tube assembly': ['Blue TPU film', 'TPU tubing', 'Open-cell foam', 'Black hot stamping foil', 'Release valves', 'Check valves'],
      'Whale body': ['20 mil clear TPU film', '19 mil clear TPU film', 'Memory foam filler', 'Glue (Loctite 770 and 4011)'],
    },
    outcome: "A palm-sized whale with a clear TPU body filled with memory foam and a blue TPU tube assembly running from its foam tail to the blowhole. Squeezing the tail pushes air through a check valve to inflate the blowhole, and a release valve lets the stored air back out. The UFP logo is formed into the body, and the tail is hot-stamped with UFP's contact details. It met all four requirements.",
    nextTime: {
      Design: ['Vacuum form the blowhole so it can inflate more', 'Find a faster alternative to vacuum forming each body half', 'Shorten the tail to tuck the check valve inside the body'],
      Process: ['Align the tube seal more accurately, since it affects every step after it', 'Find a better way to stuff foam into the body, or a different filler'],
    },
    tools: ['SolidWorks', '3D printing', 'Vacuum forming', 'Heat sealing', 'Hot stamping', 'Die cutting'],
  },
  {
    // REAL PROJECT. Add a timeline if you like (blank fields are hidden on the site).
    slug: 'boot', featured: true,
    title: 'Boot “cups with sole”',
    summary: 'A cup shaped like a boot that works as its own coaster.',
    overview: 'This project explores how everyday objects can communicate meaning beyond their practical use. Shaped like a boot yet functioning as a coaster, the redesigned cup turns a routine object into something playful and expressive, inviting humor and lightness into daily use. Designed for a design-conscious audience that values play, care, and simplicity, it integrates function and emotion, turning a small daily habit into a moment of joy.',
    tags: ['Product', 'CMF', '3D printing'],
    context: 'Semiotics class',
    role: 'Research, concepting, CAD, 3D printing, rendering', timeline: '', team: 'Solo',
    cover: 'images/boot/cover.jpg', coverAlt: 'A glass standing in a purple silicone boot, with red, brown, gray, and tan boots floating around it',
    problem: 'Condensation seems minor, but it causes real everyday frustration: wet tables, slippery cups, and water rings. Boot builds the coaster into the cup itself. Its snug, reusable silicone base catches condensation and adds grip and protection, while the playful boot form lets you tell your drink apart by color and style.',
    // Optional on any project: a comparison table shown between Problem and Process
    market: {
      rows: [
        { product: 'Corkcicle Classic Coffee Mug', base: 'Silicone “stay put” bottom', price: '$34.95', note: 'Keeps an insulated mug from sliding. Rated 4.9 across 1,396 reviews.' },
        { product: 'Bacardi Cork Base Mug', base: 'Built-in cork coaster', price: '$16', note: 'Protects surfaces, but the cork is fused to an opaque ceramic mug.' },
        { product: 'Circo Labs Rolocoasters', base: 'Merino wool felt sleeve', price: '$60 for a set of 4', note: 'Catches condensation, but the sleeve is a separate piece that sells with the glasses.' },
      ],
      takeaway: 'Existing options either fuse the base to an opaque mug or sell it as a separate accessory. Boot keeps the glass clear and makes the base a removable, expressive part of the cup, with a personality none of them have.',
    },
    // "ar" is each process image's shape (width, height), so nothing gets cropped
    process: [
      { title: 'Initial exploration', ar: [2000, 1299], text: 'Explored base profiles and ways to build a coaster into the cup, keeping a clean visual connection between glass and base. The goal was to merge protection and personality in one seamless gesture.' },
      { title: 'Boot form concepts', ar: [2000, 1378], text: "Sketched variations that pair a coaster's function with the iconic silhouette of a boot. The form bridges practicality and expression, and each variation brings its own personality, turning the cup into a conversation piece." },
      { title: '3D printing', ar: [2000, 1305], text: 'Early prints refined fit and proportion: reshaping the toe box, slimming the glass, and separating the boot into its own flexible TPU piece. The final round dialed in the tolerance so the glass slides in and out snugly, printed in yellow TPU with translucent PLA. A cowboy version in brown TPU was printed to fit a real drinking glass.' },
    ],
    outcome: "A glass paired with a snug bio-silicone boot that catches condensation, adds grip, and protects the table. Each boot has its own color and style, so it also tells you whose drink is whose and turns a practical feature into a conversation piece.",
    outcomeImages: 4,   // one wide image, then three in a row
    tools: ['CAD', '3D printing (TPU, PLA)', 'Rendering', 'Material research'],
  },
  {
    // REAL PROJECT. Digital Twin 2 (IND 447) Bluetooth speaker. Final photos show in the Outcome gallery (finalShots).
    slug: 'speaker', featured: true,
    title: 'Bluetooth Speaker',
    summary: 'A battery-powered Bluetooth speaker held in one continuous ribbon of matte black loops.',
    tags: ['CAD', '3D printing', 'Electronics'],
    context: 'Digital Twin 2',
    role: 'Sketching, CAD, prototyping, electronics, finishing', timeline: '', team: '',
    cover: 'images/speaker/cover.jpg', coverAlt: 'A blue speaker housing held inside a matte black frame that loops back and forth, with a stainless button and a small knob between the loops',
    overview: 'Digital Twin 2 explores the relationship between digital and physical, with a focus on advanced CAD and rapid prototyping, exercising the classic process “from art to part.” The project: design and build a working Bluetooth speaker. My design wraps a blue housing in a single ribbon that loops back and forth, so the frame is both the stand and the face of the speaker.',
    requirements: [
      'Fully functional as a battery-powered Bluetooth speaker. If it doesn’t work, it isn’t complete.',
      'Every internal component solidly installed, with no dangling wires or rattling. It has to survive a strong shake.',
      'All parts primarily machine-made, such as 3D printed or CNC machined, with only minor sanding or filing by hand.',
    ],
    process: [
      { title: 'Sketching', text: 'I started loose, testing dozens of simple forms before letting a band wrap, fold, and finally loop around the box. The refined sheet worked out the housing, its grille and controls, and the three-loop frame in perspective.',
        groups: [
          { title: 'Thumbnails and refined sketches', cols: 2, images: [['sketch-thumbnails', 'Form thumbnails, from boxes to wraps to loops', [1800, 1124]], ['sketch-refined', 'Refined sketches: housing, grille, controls, and the looped frame', [1800, 1193]]] },
          { title: 'Early ideas', cols: 4, images: [['sketch-1', 'Bell and cone forms', [1, 1]], ['sketch-2', 'Layered vase form', [1, 1]], ['sketch-3', 'Spool form', [1, 1]], ['sketch-4', 'Rounded forms with circle cutouts', [1, 1]], ['sketch-5', 'Paired rings', [1, 1]], ['sketch-6', 'Loops and stacked cylinders', [1, 1]], ['sketch-7', 'Three-loop frame studies', [1, 1]], ['sketch-8', 'Textured loop study', [1, 1]]] },
        ] },
      { title: 'CAD', text: 'In SolidWorks, I modeled the looped frame and explored housing forms and colors, then detailed the inside: mounts for every component, a hexagonal grille, and cutouts sized for the button and volume knob.',
        groups: [
          { title: 'Frame studies', cols: 3, images: [['cad-frame-1', 'The looped frame around the housing', [1800, 1350]], ['cad-frame-2', 'Three-quarter view', [1800, 1350]], ['cad-frame-side', 'Side view, showing how the loops layer', [1800, 1350]]] },
          { title: 'Housing and color studies', cols: 4, images: [['cad-concept-1', 'Housing study in gray and blue', [1800, 1350]], ['cad-concept-2', 'Housing study in green', [1800, 1350]], ['cad-concept-3', 'Frame and housing together', [1800, 1350]], ['cad-concept-4', 'Front view of the frame', [1800, 1350]]] },
          { title: 'Detailing the internals', cols: 3, images: [['cad-internals-1', 'Fitting the components inside', [1800, 1350]], ['cad-internals-2', 'Placing the speaker driver', [1800, 1350]], ['cad-dims', 'Sizing the cutouts for the controls', [1800, 1350]], ['cad-housing', 'Housing shell with the hexagonal grille and internal mounts', [1350, 1800]], ['cad-mount', 'Adding snaps', [1350, 1800]], ['cad-internals-3', 'Front view with the driver opening', [1350, 1800]]] },
        ] },
      { title: '50% scale model', text: 'Before printing full size, I printed a model at half scale to check the proportions and how the parts come apart: two frame halves, the housing, the grille, and the base plate.',
        groups: [{ cols: 4, images: [['scale-1', 'The scale model, taken apart', [1, 1]], ['scale-2', 'Frame halves around the assembled housing', [1, 1]], ['scale-3', 'Assembled, in hand', [1, 1]], ['scale-4', 'Assembled, three-quarter view', [1, 1]]] }] },
      { title: 'Electronics', text: 'I planned the circuit on paper, laying out each board and drawing the connections, then wired and tested it on the bench before anything went into the housing: a speaker driver, an amplifier with a volume knob, a Bluetooth receiver, a charging board, a rechargeable battery, and a stainless power button.',
        groups: [
          { title: 'Planning the layout', cols: 3, images: [['wiring-plan-1', 'Mapping the boards and connections', [1350, 1800]], ['wiring-plan-2', 'Amplifier, receiver, and driver connections', [1350, 1800]], ['wiring-plan-3', 'Power and charging', [1350, 1800]]] },
          { title: 'Testing on the bench', cols: 2, images: [['wiring-1', 'The full circuit, wired', [1070, 976]], ['wiring-2', 'Powered on and playing', [1070, 976]]] },
        ] },
      { title: 'Printing and finishing', text: 'The full-size parts were 3D printed, sanded smooth, primed, and spray painted: blue for the housing and grille, matte black for the frame. Mounts printed into the housing hold every component in place.',
        groups: [
          { title: 'Sanding and primer', cols: 4, images: [['print-raw', 'Raw prints of the frame halves', [1800, 1350]], ['print-sanded', 'Sanded housing, grille, and base', [1800, 1350]], ['print-primer-2', 'Every part primed', [1800, 1350]], ['print-dryfit', 'Dry fit in primer', [1350, 1800]]] },
          { title: 'Inside the housing', cols: 3, images: [['print-inside-1', 'Mounts and shelves for each component', [1350, 1800]], ['print-inside-2', 'Holes for the button and volume knob', [1350, 1800]], ['print-inside-3', 'Inside view', [1350, 1800]]] },
          { title: 'Color', cols: 3, images: [['print-blue', 'Housing and grille in blue', [1350, 1800]], ['print-black', 'Frame halves in matte black', [1350, 1800]]] },
        ],
        videos: [{ file: 'primer-test.mp4', caption: 'First full test, assembled in primer before painting', poster: 'primer-test-poster', portrait: true }] },
    ],
    outcome: 'A working Bluetooth speaker where one continuous matte black ribbon loops around a blue housing, holding it up and framing it. The stainless power button and volume knob sit between the loops. It passed the shake test: after a strong shake it still played, with no rattling and nothing loose inside.',
    // Videos of the speaker playing, shown in the Outcome section with playback controls and sound.
    // To add one: put the .mp4 in videos/speaker/ and list it here, e.g.
    //   videos: [{ file: 'playing-1.mp4', caption: 'Playing music' }, { file: 'playing-2.mp4', caption: 'Volume up' }],
    // Optional: poster: 'final-1' shows that photo before the video plays. Nothing shows while this list is empty.
    videos: [],
    finalShots: [['final-1', 'Front', [1344, 1800]], ['final-2', 'Three-quarter view', [1344, 1800]], ['final-3', 'Charging port side', [1344, 1800]], ['final-4', 'Studio view', [1350, 1800]]],
    tools: ['SolidWorks', '3D printing', 'Spray paint'],
  },
  {
    // REAL PROJECT. Add a timeline, team, or tools if you like (blank fields are hidden).
    slug: 'rover', featured: true,
    title: 'Chatter Rover Redesign',
    summary: 'A Fisher-Price Chatter Phone reimagined as a rugged pull-along rover for outdoor play.',
    tags: ['Toy design', 'Product', 'CMF'],
    context: 'Fisher-Price redesign, IID Visualization Techniques 2',
    role: 'Research, sketching, rendering, CMF', timeline: '', team: 'Solo',
    cover: 'images/rover/cover.jpg', coverAlt: 'Chatter Rover, a green toy rover with an orange lift-top cab and a friendly face, sitting in a sandbox',
    overview: "The brief was to redesign an iconic toy: the Fisher-Price Chatter Phone, which has barely changed since 1962. Research showed what to keep and what to rethink. Adults feel a strong nostalgia for it, while reviews of today's version point to a 4-inch cord that's too short, plastic that feels cheap, and play that doesn't hold kids' attention for long. Chatter Rover keeps the pull string and friendly face, but trades the rotary dial for a rugged off-road body built for the sandbox, with a snap-in shovel, a bin for collected treasures, and a lift-top cab that hides extra storage.",
    market: {
      labels: { base: 'Ages', note: 'Features' },   // column names for this table
      fit: 'Chatter Rover',
      rows: [
        { product: 'Fisher-Price Chatter Telephone', base: '12+ months', price: '$11.87', note: 'Pull-along phone with ringing sounds and eyes that move up and down.' },
        { product: 'Winfun Talk N Pull Phone', base: '12+ months', price: '$21.99', note: 'Pull string, lights, and buttons.' },
        { product: 'Le Toy Fan Vintage Wooden Phone', base: '12+ months', price: '$21.99', note: 'Wooden phone with a ringing bell and spinning dial.' },
        { product: 'John Deere Johnny Tractor Flashlight', base: 'Preschool', price: '$13.95', note: 'Tractor with an interactive flashlight.' },
        { product: 'Little Tikes Dirt Diggers 2-in-1', base: '2+ years', price: '$17.99', note: 'Digger with a removable scoop.' },
      ],
      takeaway: 'Phone-style pull toys focus on sounds and lights, while vehicle toys bring outdoor play but lose the pull-along charm. Chatter Rover combines the two: a friendly pull toy built to dig, haul, and explore.',
    },
    // img: [file name in images/rover, caption, optional [width, height]]. "wide: true" shows a group full width.
    process: [
      { title: 'Studying the original', text: 'The Chatter Phone has changed more than most people remember: from a wooden toy with star decals and metal bells, to all plastic with a shorter pull string, to a rounder body, to today\u2019s brighter version with animated eyes. Each update made it safer while keeping its nostalgic charm.',
        groups: [{ wide: true, images: [['history-evolution', 'Chatter Phone evolution, 1962 to today', [2000, 1083]]] }] },
      { title: 'Visual brand language', text: 'I set the direction as Off-Road Exploration: rugged, playful, and natural. The board pulls from tractors, jeeps, and sand play, with a palette of army green, olive, sand beige, dark gray, and yellow, and details like chunky forms, laser-etched textures, soft rubber treads, and a removable scoop.',
        groups: [{ wide: true, images: [['vbl-board', 'Off-Road Exploration mood board', [1800, 1165]]] }] },
      { title: 'Sketches', text: 'Sketches explored chunky, jeep-like bodies, storage compartments, and a friendly face that carries the Chatter Phone\u2019s personality into the new form.',
        groups: [{ wide: true, images: [['sketches-sheet', 'Concept sketches', [2000, 1116]]] }] },
      { title: 'Render progression', text: 'I refined the design over eight rounds, moving between Vizcom renders and quick sketch overlays. The shovel moved up to the roof, side compartments were added for rocks and treasures, the character face appeared, the top turned traffic-cone orange, and the cab became a lift-up lid with a joint the shovel clicks into.',
        groups: [{ images: [['round-1', 'Round 1: camo off-road start'], ['round-2', 'Round 2: sketch study'], ['round-3', 'Round 3: shovel on the roof, side compartments, and a face'], ['round-4', 'Round 4: traffic-cone orange top'], ['round-5', 'Round 5: sketch study'], ['round-6', 'Round 6: lift-up cab and click-in shovel'], ['round-7', 'Round 7: sketch study'], ['round-8', 'Round 8: sketch study']] }] },
      { title: 'Final design', text: 'The final rover pairs a snap-fit shovel and a wide storage bin with a lift-top shell, oversized wheels, and a 7-inch tow rope.',
        groups: [{ cols: 2, images: [['final-main', 'Snap-fit shovel, storage bin, and tow rope'], ['final-lift', 'Lift-top shell with storage underneath']] }] },
      { title: 'Tech pack', text: 'The tech pack documents the rover for production: injection-molded HDPE plastic, an 8-inch body about 5 inches tall, a green, black, and orange colorway, and a 7-inch cord kept intentionally short to meet safety regulations that prevent entanglement.',
        groups: [{ wide: true, images: [['tech-pack', 'Tech pack: dimensions, colors, material, and cord length', [2000, 1246]]] }] },
    ],
    details: { title: 'Design details', lists: {
      Features: ['Snap-fit joint keeps the shovel secure during play', 'Wide bin holds collected treasures and encourages open-ended play', 'Lift-top shell reveals extra storage underneath', 'Oversized wheels stay stable on uneven outdoor terrain'],
      Specs: ['Injection-molded HDPE plastic', 'About 8" long and 5" tall', '7" tow rope, short by design to prevent entanglement', 'Green, black, and orange colorway'],
    } },
    outcome: "Chatter Rover keeps what people love about the Chatter Phone, a friendly face and a pull string, and gives kids more reasons to keep playing: a shovel to dig with, a bin to fill, a hidden compartment to discover, and wheels built for sand. Its 7-inch tow rope is long enough to pull and short enough to meet child safety standards.",
    outcomeImages: 1,   // optional: how many outcome photos to show (up to 3)
    tools: ['Vizcom'],
  },
  {
    slug: 'trace', featured: false, morePage: true,   // shows on the More Projects page instead of the home page
    title: 'Trace',
    summary: 'A smart catch tray that chimes if you\u2019re about to leave home without your everyday essentials.',
    tags: ['Product', 'Interaction', 'Research'],
    context: 'Semiotics',
    role: 'Research, concepts, storyboards, CMF', timeline: '', team: '',
    cover: 'images/trace/cover.jpg', coverAlt: 'Trace, a dark wood catch tray with two small speaker grilles, on a black backdrop',
    overview: "A smart catch tray that learns your routines and uses gentle chimes to remind you if you\u2019re leaving home without your everyday essentials. It brings calm and confidence to the moment of leaving home.",
    market: {
      labels: { base: 'Material', note: 'Size' },
      fit: 'Trace',
      rows: [
        { product: 'Edie Parker Spotted Catchall', base: 'Acrylic', price: '$195', note: '12.5\u2033 \u00d7 8.5\u2033 \u00d7 1.5\u2033' },
        { product: 'Anya Brown Swirled Resin Catchall Dish', base: 'Resin, high-gloss finish', price: '$39.95', note: '6.5\u2033 \u00d7 6.25\u2033 \u00d7 2.5\u2033' },
        { product: 'Schoolhouse Sonia Round Lacquer Tray', base: 'Lacquered MDF', price: '$79', note: '11\u2033 diameter, 1.75\u2033 tall' },
      ],
      takeaway: 'Existing catchalls are purely decorative. Trace keeps the familiar entryway tray but adds a quiet layer of awareness.',
    },
    process: [
      { title: 'Form sketches', text: 'I started with tray forms: smooth, sloped shapes that hold keys and a wallet without rigid organization.',
        groups: [{ cols: 2, images: [['trace-page-04', 'Tray form sketches', [1800, 1165]], ['trace-page-05', 'Tray form sketches', [1800, 1165]], ['trace-page-06', '\u201cConversation Pit\u201d form study', [1800, 1165]], ['trace-page-07', 'Shaded form studies', [1800, 1165]]] }] },
      { title: 'Concept 1: Light', text: 'A tray that uses gentle lighting to remind you if you\u2019re leaving without your essentials. A soft glow around the rim signals forgotten items.',
        groups: [{ cols: 3, images: [['trace-page-08', 'Concept', [1800, 1165]], ['trace-page-09', 'Story panel', [1800, 1165]], ['trace-page-10', 'Experience storyboard', [1800, 1165]]] }] },
      { title: 'Concept 2: Sound', text: 'A tray that plays a gentle tune when it senses you leaving with your essentials still inside. This became the final direction.',
        groups: [{ cols: 3, images: [['trace-page-11', 'Concept', [1800, 1165]], ['trace-page-12', 'Story panel', [1800, 1165]], ['trace-page-13', 'Experience storyboard', [1800, 1165]]] }] },
      { title: 'Concept 3: Phone ping', text: 'A shared family tray that pings a phone with a simple key icon when someone leaves their things behind.',
        groups: [{ cols: 3, images: [['trace-page-14', 'Concept', [1800, 1165]], ['trace-page-15', 'Story panel', [1800, 1165]], ['trace-page-16', 'Experience storyboard', [1800, 1165]]] }] },
      { title: 'CMF exploration', text: 'Finishes explored: stainless steel, white \u201cSound Waves,\u201d wood, and matte black.',
        groups: [{ cols: 2, images: [['trace-page-17', 'CMF exploration', [1800, 1165]], ['trace-render', 'Final render in wood', [1800, 1012]]] }] },
    ],
    details: { title: 'How it works', lists: {
      'The sound': ['Short musical cues feel more emotional, recognizable, and pleasant than basic tones', 'People already hear musical alerts from washing machines, fridges, and doorbells, so a gentle chime feels natural at home', 'Inspired by familiar sounds like the Mac startup chime and the NBC tritone'],
      'RFID sensing': ['A small passive RFID tag goes on each item: a keychain, a wallet card, an earbuds case', 'A multi-antenna reader in the tray senses which items are present', 'No scanning, no positioning, and no effort from the user'],
    } },
    // Optional on any project: text sections, each a list of paragraphs or [lead, paragraph] pairs
    sections: [
      { title: 'Semiotic analysis', paras: ["This tray takes a moment we barely think about, dropping our keys when we get home, and turns it into a small act of awareness. It learns when we usually leave and plays a tune if something we need is still sitting there, so forgetting carries a tiny consequence. The sound reveals the absence we might not notice in the rush out the door. By paying attention for us, it brings a little calm to the chaos, helping us step outside feeling ready instead of realizing too late."] },
      { title: 'Narrative investor brief', paras: [
        ['Vision', 'This product brings calm and confidence to the moment of leaving home. It learns our routines and supports us through a gentle sound cue that reminds us when we are about to forget something important.'],
        ['Opportunity', 'Life moves quickly, and routines are often chaotic. Smart home products are common in many rooms of the house, yet the doorway remains overlooked. People want reassurance without harsh alarms or overwhelming notifications. They want help that feels simple, human, and supportive.'],
        ['User', 'Anyone who relies on everyday carry items such as keys, a wallet, or earbuds, and wants to feel prepared when stepping out the door.'],
        ['Scenario', 'Placed by the entryway, the tray becomes part of the person or family\u2019s daily routine. Keys and wallets are dropped into the tray as people return home. When someone is about to leave without their essentials, the tray detects the departure pattern and plays a soft chime that signals the mistake before it becomes a problem.'],
        ['Interaction strategy', 'A smooth, sloped tray holds personal items without rigid organization. Sensors inside the tray learn common patterns of arrival and departure. When items are left behind, the tray responds with a gentle chime inspired by warm, melodic cues. The interaction remains simple and natural: drop, listen, grab, go.'],
        ['Semiotic goals', 'The chime communicates care, not warning. It conveys attention, readiness, and support. The sound becomes a familiar part of the home, similar to a doorbell or a morning alarm, but softer and more personal.'],
        ['Cultural value', 'We often use technology that distracts us. This object does the opposite. It listens quietly and helps at the exact moment support is needed. It shows how sound can create comfort and reduce stress, allowing people to leave home feeling prepared and confident.'],
      ] },
    ],
    outcome: "Trace keeps the familiar entryway catch tray and adds a quiet layer of awareness. Drop your keys when you get home, and if you\u2019re about to leave without them, a soft chime calls you back. Drop, listen, grab, go.",
    outcomeImages: 1,
    tools: [],
  },
  {
    // REAL PROJECT. Advanced Design Studio (IND 475) group project. CAD (images marked "Team CAD") by Alex Waters.
    slug: 'squeaky-clean', featured: true,
    title: 'Squeaky Clean',
    summary: 'A walnut wardrobe that cleans your clothes where they hang, so you never need a washing machine.',
    tags: ['Product', 'Interaction', 'Speculative'],
    context: 'Advanced Design Studio, speculative concept',
    role: 'Mood board, concept description, sketches, technical diagrams, UI and Figma prototype', timeline: 'Fall 2026, one semester', team: 'Eliana King, Alex Waters, Sarah Mason',
    link: { label: 'Try the prototype in Figma', href: 'https://www.figma.com/proto/FjfGaKroYm2PifQN5ckcmD/Laundry-UI-v2?node-id=1-139&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A130&show-proto-sidebar=1' },
    cover: 'images/squeaky-clean/cover.jpg', coverAlt: 'A rounded walnut wardrobe with frosted glass doors and four drawers in a sunlit bedroom',
    overview: 'Squeaky Clean is a walnut wardrobe that stores and cleans clothes in the same place. Sealed zones circulate ozone to refresh garments, a steam drawer treats stains, and terracotta catalyst tiles turn the ozone back into clean oxygen. Built-in scanners read each garment’s fabric to set the right clean, and a DNA care label keeps a record that travels with the garment for resale or recycling. It’s a speculative concept, built on technologies that already work in medical, industrial and recycling settings but not yet at home.',
    requirementsTitle: 'The brief',
    requirements: [
      'A speculative design proposal for a product that doesn\u2019t exist yet',
      'An inspiration and mood board, and a description of the concept',
      '3H and trend analysis of every technology in the concept',
      'Analog and digital concept sketches that show how the concept evolved',
      'A CAD model with beauty shots',
      'For extra credit, a concept UI showing how people would use it',
    ],
    market: {
      intro: 'Why does a 2026 washer still look and work like one from 1947? The drum, motor and wash-rinse-spin process have barely changed since the early 1900s. Today’s machines add heat-pump drying, AI cycles, auto dosing and apps, but water and energy are still their biggest impacts, and laundry microfibers make up about a third of primary ocean microplastics. Ozone disinfection and fabric sensing already work in hospitals and industry, just not in home laundry. We mapped each technology across three horizons: what people use now, where it already exists, and how it could work at home.',
      labels: { product: 'Technology', base: 'H1: today', price: 'H2: in industry', note: 'H3: in the home' },
      fit: 'Squeaky Clean',
      rows: [
        { product: 'Ozone cleaning', base: 'Laundry detergent', price: 'Medical ozone disinfection, enzyme detergent', note: 'Home ozone cleaning with adjustable concentration' },
        { product: 'Catalyst tiles', base: 'Chemical and air filters', price: 'Activated carbon absorption', note: 'Carulite 200 catalyst tiles that turn ozone back into oxygen' },
        { product: 'NIR scanner', base: 'Manual sorting and care labels', price: 'NIR sorting in recycling and industry', note: 'Home NIR scanning linked to RFID tags' },
        { product: 'RFID tags', base: 'Clothing material tags', price: 'Single-use RFID for payments and information', note: 'Updatable tags that hold a garment’s passport and history' },
        { product: 'DNA data storage', base: 'Hard drives and paper files', price: 'Long-term magnetic tape storage', note: 'Home DNA data storage' },
      ],
      takeaway: 'The technologies already exist. The product doesn’t, so Squeaky Clean brings them home in one piece of furniture.',
    },
    process: [
      { title: 'Mood board', text: 'I pulled together the materials and details that shaped the look: warm walnut, terracotta breeze blocks, fluted glass, and soft rounded corners.',
        groups: [{ cols: 1, images: [['mood-board', 'Mood board', [1800, 1013]]] }] },
      { title: 'Concept exploration', text: 'We explored three directions, from grounded to blue sky: a cabinet with sealed cleaning chambers, a rotating carousel closet, and a porous ceramic shell that breathes. We moved forward with the zoned cabinet, which fits a standard closet footprint, then worked out how a sealed zone keeps ozone in and how a scanning strip identifies each garment.',
        groups: [{ cols: 2, images: [['concepts-directions', 'Three directions: grounded, base, and blue sky', [2000, 1125]], ['concepts-zoned', 'Zoned cabinet, sealed zone, and scan and sort', [2000, 1125]]] }] },
      { title: 'Sketches', text: 'I refined the zoned cabinet into a rounded walnut wardrobe with glass doors and a terracotta tile side panel, then sketched the key details: the control dial, a steam drawer for stains, swappable catalyst tiles, and the DNA storage module.',
        groups: [{ cols: 3, images: [['sketch-details', 'Control dial, steam drawer, and swappable terracotta catalyst tiles', [1800, 1344]], ['sketch-steam', 'Steam cleaning drawer', [1800, 1344]], ['sketch-dna', 'DNA data storage module', [1272, 992]]] }] },
      { title: 'Technical diagrams', text: 'I drew labeled diagrams to show how it works. Room air is filtered and dried, a generator turns it into ozone, and a fan pushes it down through each sealed zone. The catalyst tiles turn it back into oxygen before it leaves. During a cycle, a solenoid pin locks the door, a gasket seals it, and it only unlocks once the ozone sensor reads safe.',
        groups: [
          { title: 'Tech breakdown', cols: 1, images: [['diagram-tech', 'Tech breakdown: airflow, ozone, scanning, and sealing', [2000, 1125]]] },
          { title: 'Locking', cols: 1, images: [['diagram-lock', 'Locking: solenoid, lock pin, and gasket, locked and open', [2000, 1125]]] },
        ] },
      { title: 'Team CAD', text: 'Alex Waters modeled the wardrobe in SolidWorks: 2100 mm wide, 2100 mm tall and 690 mm deep, with terracotta tiles on the side and a plinth that hides the air intake.',
        groups: [
          { cols: 1, images: [['cad-drawing', 'Team CAD: drawing with top, front, right, and isometric views', [2000, 1125]]] },
          { cols: 3, images: [['cad-closed', 'Team CAD: closed, in a bedroom', [1643, 1232]], ['cad-open', 'Team CAD: doors open, steam drawer running', [1242, 931]], ['cad-open-angle', 'Team CAD: open from the side', [1332, 999]]] },
          { cols: 4, images: [['cad-angle', 'Team CAD: three-quarter view', [717, 956]], ['cad-tiles-side', 'Team CAD: terracotta tile side panel', [699, 932]], ['cad-tiles', 'Team CAD: catalyst tile detail', [588, 784]], ['cad-lock-pin', 'Team CAD: door gasket and lock pin', [588, 784]]] },
        ] },
      { title: 'UI and Figma prototype', text: 'I designed the companion app and built the prototype in Figma, drawing on warm, dark interfaces with big, readable gauges. The flow follows one load from start to finish: welcome, home, load a zone, scan fabrics, choose a cycle, clean, and unlock.',
        groups: [
          { title: 'UI inspiration', cols: 1, images: [['ui-inspiration', 'UI inspiration', [2000, 1125]]] },
          { title: 'App walkthrough', cols: 1, images: [['ui-screens', 'Welcome, home, load, scan, choose, clean, and unlock', [1767, 455]]] },
        ] },
    ],
    details: { title: 'How it works', lists: {
      'Cleaning': ['Sealed zones circulate ozone to clean and refresh clothes where they hang', 'A steam drawer pre-treats stains before a deep clean', 'Terracotta catalyst tiles turn the ozone back into oxygen before air leaves the cabinet'],
      'Knowing each garment': ['An NIR strip reads each fiber’s light signature to set the right dose', 'RFID care-label tags give every garment a permanent ID', 'A DNA care record stays with the garment for resale or recycling'],
      'Safety': ['A compressed gasket seals each zone', 'A solenoid pin keeps the door locked mid-cycle', 'Doors unlock only when the ozone sensor reads safe'],
    } },
    outcome: 'A wardrobe that stores and cleans clothes in one place, with no drum and no water down the drain. It’s speculative, but every part of it runs on technology that already works in hospitals, factories and recycling plants.',
    outcomeImages: 1,
    tools: ['Procreate', 'Vizcom', 'SolidWorks', 'Figma', 'Canva'],
  },
  {
    // REAL PROJECT. UI/UX case study. Add a context (class), timeline, or tools when you have them.
    slug: 'shop', featured: true,
    title: 'Is the Shop Open?',
    summary: 'A phone-first status view that tells Syracuse students whether a VPA fabrication shop is open, staffed, and usable right now.',
    tags: ['UX/UI', 'Research', 'Interaction'],
    context: 'Personal project',
    role: 'Research, UX/UI, prototyping', timeline: '', team: '',
    link: { label: 'Try the prototype in Figma', href: 'https://www.figma.com/proto/6OY1FDFtd7i587G3y96B0q/Is-The-Shop-Open--Eliana-King?node-id=2007-3131&p=f&viewport=-423%2C190%2C0.28&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2007%3A3131&show-proto-sidebar=1&page-id=1%3A81' },
    cover: 'images/shop/cover.jpg', coverAlt: 'Three phone screens: a lock screen alert, the Today view of every shop, and a shop page with a timeline for the space and the technician',
    overview: 'Before heading to a VPA fabrication shop, students need to know three things: is it open, is a technician there, and is the machine they need working. All of that information exists on the university’s Answers site, but it’s split across pages, written as notes, and hard to reach on a phone. I researched how students find out today, then designed a status view that puts it all in one place, with a posting tool simple enough for the one staff member who keeps it up to date.',
    problem: 'Shop hours change almost daily, but the hours page hadn’t been updated in over two weeks. Closures, broken machines, and technicians leaving early live in an Announcements box on a different page. So most students ask a friend, or just show up and hope.',
    process: [
      { title: 'Research plan', wide: true, text: 'I used three methods in October 2026: an audit of the VPA Shops pages on answers.syr.edu on desktop and phone, interviews with the Director of VPA Fabrication Shops and a Studio Technician, and a two-minute Google Forms survey of design students. I used Claude to help collect and organize the data from all three.' },
      { title: 'Site audit', text: 'I walked through the pages a student would use to answer “Can I use the shop right now?” and marked every point of friction. Numbers on each screenshot match the notes below it.',
        groupCols: 2,
        groups: [
          { title: 'Answers home page', cols: 1, nocap: true, images: [['audit-home', 'Answers home page', [1864, 924]]], notes: ['A cookie banner and an anonymous-access notice appear before any content, on every visit.', 'The main entry point is a blank search bar. Nothing tells a student that shop hours live here, or what to search for.', 'The sidebar shows the university’s structure, not student tasks. On a phone, it isn’t visible at all.'] },
          { title: 'VPA Shops main page', cols: 1, nocap: true, images: [['audit-vpa', 'VPA Shops main page', [1864, 850]]], notes: ['A broken machine is announced here: the Warehouse CNC is down, waiting on parts.', 'An early technician departure for Sunday is also here, but not on the hours page for that shop.', 'This page was updated 6 hours before the audit, while the hours page was last updated September 29.', 'To reach the shop pages, students go through a navigation tree of the whole school, including offices like budget and IT.'] },
          { title: 'Shop Hours/Calendar', cols: 1, nocap: true, images: [['audit-hours-1', 'Shop Hours/Calendar, part 1', [1864, 865]]], notes: ['Lunch and dinner breaks appear as a note above the hours, and the break times differ by shop.', 'Classes take priority during listed hours, but there’s no way to know in advance when a class is using a shop.', 'Hours vary by day: the Warehouse shop closes at 12:30 on Fridays and is closed Saturdays.', 'Last updated September 29, even though hours change almost daily.'] },
          { title: 'Shop Hours/Calendar, continued', cols: 1, nocap: true, images: [['audit-hours-2', 'Shop Hours/Calendar, part 2', [1864, 949]]], notes: ['For the Warehouse digital fab lab, technician availability depends on how busy the wood and plastic shops are.', 'ComArt’s breaks (12:00 and 5:00) are at different times than the Warehouse’s (1:30 and 5:30).'] },
          { title: 'Shop Hours/Calendar, end', cols: 1, nocap: true, images: [['audit-hours-3', 'Shop Hours/Calendar, part 3', [1864, 954]]], notes: ['For ComArt Digital Fab, the listed hours mean when a technician is present, not when students can use the space. The same page uses “hours” two different ways.', 'Thursday and Friday just say “Open,” with no times.', 'A note that Shaffer Print Lab hours begin on October 5 was still posted after that date had passed.'] },
          { title: 'Shop locations', cols: 1, nocap: true, images: [['audit-locations', 'Shop locations', [1864, 953]]], notes: ['The page says there are four fabrication spaces, then lists three buildings.', 'The same shop has different names on different pages: “Wood/Metal Shop, Suite 118” here, “Warehouse Shop (Wood/Metal)” on the hours page.', 'Building access is a separate step, requested by emailing a different contact for each building.'] },
        ] },
      { title: 'Staff interviews', wide: true, text: 'I talked with the Director of VPA Fabrication Shops and a Studio Technician, using the same questions with both. These are summaries of my notes, not word-for-word quotes.',
        table: { head: ['Question', 'What I heard'], rows: [
          ['How often do hours change?', 'Almost daily, according to the director. The goal is to keep them consistent.'],
          ['Who updates the pages?', 'Only the director. Each change takes a few minutes.'],
          ['How do students learn a machine is down?', 'Only from the Announcements box on the main VPA Shops page.'],
          ['How often do students show up to a closed shop?', 'Not often, both said. The exception is Sundays during machine authorizations.'],
          ['Would a shop Instagram account help?', 'No. No one has time to run it, and it depends on students following along.'],
          ['How do students find the site?', 'QR codes posted around the shops. On a phone, the site’s navigation panel doesn’t appear.'],
          ['What do you wish every student knew?', 'To bring safety glasses (technician), and everything that’s already on the website (director).'],
        ] } },
      { title: 'Student survey', wide: true, text: 'A two-minute Google Form shared with design students. Responses so far come from industrial design seniors who use the shops a few times a month, so these results point to patterns worth testing, not final conclusions.',
        survey: [
          { q: 'How do you usually find out if a shop is open?', bars: [['Ask a friend or classmate', 'All'], ['Answers website', 'Most'], ['Just show up', 'Half', 'y'], ['Other', 'Some'], ['Ask a professor', 'None'], ['Email the shop', 'None']], note: 'Every student asks a friend. The website is used too, but alongside other people, not instead of them.' },
          { q: 'Have you ever arrived to find a shop closed, on break, full of a class, or missing a machine you needed?', bars: [['Never', 'Some'], ['Once', 'None'], ['A few times', 'Half', 'r'], ['Often', 'Some', 'r']], note: 'Most have, at least a few times. Staff see this happen rarely, possibly because they only see the students who walk in.' },
          { q: 'Before this survey, did you know shop hours are posted on Answers?', bars: [['Yes, and I use it', 'Half'], ['Yes, but I don’t use it', 'Half', 'y'], ['No', 'None']], note: 'Everyone knew the hours were there, but half don’t use that page.' },
          { q: 'How easy is it to find out whether you can use a shop right now?', bars: [['1, very hard', 'None'], ['2', 'Half', 'y'], ['3', 'Half', 'y'], ['4', 'None'], ['5, very easy', 'None']], note: 'Average 2.5 out of 5. No one rated it easier than 3.' },
        ],
        quotes: { title: 'If you could check one thing about a shop in five seconds on your phone, what would it be?', items: ['Able to see itinerary of materials, products available at each [shop]', 'If the techs are in, and which one is working/ if they are on a quick break and will be back', 'laser cut template'] } },
      { title: 'What I found', wide: true, text: 'Six findings from the audit, interviews, and survey. Each one shaped a specific design decision.',
        findings: [
          ['The information exists, but it’s split up.', 'The weekly schedule lives on one page. Everything that changes it (closures, broken machines, technicians leaving early) lives in an Announcements box on a different page. Students have to combine the two in their heads.'],
          ['The schedule changes almost daily, but the hours page doesn’t.', 'The hours page was last updated September 29, while Announcements was updated hours before my audit.'],
          ['Staff and students see the problem differently.', 'Both staff members said students rarely show up to a closed shop. But most students said they had, at least a few times.'],
          ['Students rely on each other, not the website.', 'Every student asks a friend to find out if a shop is open, and half just show up. Half of those who know about the hours page don’t use it.'],
          ['Who’s there matters as much as when it’s open.', 'One student’s top wish was to see whether technicians are in, or on a quick break. Some shops already list technician hours separately from when students can use the space, but the pages don’t explain the difference.'],
          ['Any solution can’t add work for staff.', 'One person updates every shop page, and there’s no time to run something like an Instagram account.'],
        ] },
      { title: 'From findings to design decisions', wide: true, text: 'The concept is a phone-first status view, reached through Blackboard, with a simple posting tool for staff. Every part of it traces back to something I learned.',
        table: { head: ['What I learned', 'Design response'], rows: [
          ['Daily changes live on a separate page from the schedule', 'A Today view that combines each shop’s schedule with that day’s changes, so students don’t have to'],
          ['Hours mean different things: when the space is open vs. when a technician is there', 'Separate indicators for the space and for staffing, including a timeline with one lane for each'],
          ['A student’s top wish was knowing if techs are in or on break', 'Technician status on every shop card, and alerts when a technician leaves early'],
          ['Breaks and class priority are buried in notes', 'Breaks drawn directly on each shop’s timeline for the day'],
          ['One person updates everything, with no time for more', 'A posting flow that takes no longer than typing an announcement does now'],
          ['Old notices stay up after they’ve passed', 'Every update has an end time and removes itself automatically'],
          ['Answers’ navigation disappears on phones; students rely on friends', 'A mobile-first design, delivered through Blackboard, which every student already uses'],
          ['Staff’s top reminder is safety glasses', 'A “Before you go” checklist on each shop'],
          ['The most common question is about printers', 'Printer outages use the same out-of-service status as machines. Printer setup help is out of scope.'],
          ['No staff time for an Instagram account', 'Not pursued. The concept uses channels students already check.'],
          ['A student wants to see available materials and laser cut templates', 'Noted for the future. Out of scope for this project, which focuses on status, not inventory.'],
        ] } },
      { title: 'The design', text: 'Students open Today and see every shop at a glance: open or closed, until when, the day’s breaks on a timeline, and anything that changed. Each shop page splits the space from the technician, so “open” never hides “no help after 4.” Staff post an update by tapping a shop and what changed, and it reaches Today, the Updates tab, and Blackboard at once, then removes itself when it ends. I designed the wireframes in Figma with Claude.',
        groups: [
          { title: 'Student view', cols: 5, images: [['screen-today', 'Today: every shop, with the day’s changes on top', [804, 2908]], ['screen-shop', 'Shop page: one timeline lane for the space, one for the technician', [804, 2816]], ['screen-shops', 'Shops: every space by building, with one name for each', [804, 1798]], ['screen-updates', 'Updates: only what’s current, removed when it ends', [804, 1748]], ['screen-closed', 'A closed day: what opens next, and when', [804, 1982]]] },
          { title: 'Alerts, widgets, and the staff posting flow', cols: 4, images: [['screen-notification', 'A Blackboard alert when a technician leaves early', [804, 1748]], ['screen-widgets', 'Home screen widgets for the shops you use', [804, 1748]], ['screen-staff-new', 'Staff: pick a shop, what changed, and when it ends', [804, 1996]], ['screen-staff-live', 'Staff: live updates, with a reminder for open-ended outages', [804, 1748]]] },
        ] },
    ],
    outcome: 'One place that answers “Can I use the shop right now?” in a few seconds, on the phone students already have in their hands. It combines the schedule with the day’s changes, separates the space from the technician, and lets one staff member keep it all current without adding work.',
    outcomeImages: 1,
    nextTitle: 'Next steps',
    nextTime: {
      'Test': ['Run task tests with 5 to 6 students, comparing the current Answers pages with the prototype on the same tasks'],
      'Widen': ['Share the survey with other majors and first-year students, who may know the least about the shops'],
      'Follow up': ['Ask the shops director how class takeovers are communicated, what “Open” means for ComArt Digital Fab, and how authorizations work'],
    },
    tools: ['Google Forms', 'In\u2011person interviews', 'Figma', 'Claude'],
  },
  {
    // CAPSTONE: research snapshot. Research is done (fall 2026); design and making happen in spring 2027.
    // Keep it de-identified: no participant, expert, community, or city names.
    slug: 'capstone', featured: true,
    title: 'Senior Capstone',
    summary: 'A semester of research into how older adults manage their medications at home. Design and making start in spring 2027.',
    tags: ['Research', 'Product'],
    cursor: 'See the research',
    question: 'How might we make daily medication routines feel less like a burden and more like a moment of care?',
    snapshot: {
      status: 'Research done, designing next',
      intro: 'I spent the fall talking with older adults and experts about how medications actually get managed at home. Most of what I heard had nothing to do with remembering.',
      timeline: [['Fall 2026', 'Research, in Advanced Research Methods'], ['Spring 2027', 'Design and making']],
      methods: [
        ['Literature review', 'Care theory, medication adherence studies, aging and caregiving research, packaging trials, and prescription labeling law.'],
        ['Four expert interviews', 'Medical labeling and usability testing, healthcare human factors, the sociology of aging, and pharmacy practice.'],
        ['Five conversations with older adults', 'Three at an independent living community and two with women in their own homes, one of them by text, with photos of her medication setup.'],
        ['Objects, not behavior', 'I passed around an amber vial, a blister card and a pharmacy pouch and asked how people manage their medications. I never asked what they take or whether they miss doses.'],
      ],
      findings: [
        ['Nobody mentioned forgetting.', 'Most medication products are built around reminders, but the problems people described were physical: caps that are hard on aging hands, small pills that spill and are hard to pick up, and pills that look alike.'],
        ['Nothing in the home does both jobs.', 'The pharmacy vial holds the only label that says what a pill is, and a pill organizer gives that label up to make pills easier to take. Once a pill leaves its bottle, nothing in the house can identify it.'],
        ['The real work happens at the refill.', 'People refill when they notice they\u2019re running low. That session is where the caps get opened, where mistakes happen, and the only point where family members were involved.'],
      ],
    },
    note: "I start designing in January. If you have thoughts, experiences, or ideas about medication routines, I'd love to hear them. Email me at",
  },
  {
    slug: 'drift', featured: false,
    title: 'Drift',
    summary: 'A wayfinding app and kiosk that help first-week students find their way.',
    tags: ['UX', 'Service design', 'Figma'],
    context: 'Interaction Design II',
    role: 'UX research, prototyping, visual design', timeline: '12 weeks', team: 'Team of 3',
    cover: 'images/drift/cover.jpg', coverAlt: 'Drift wayfinding app on a phone next to a campus kiosk',
    problem: 'New students told us the official campus map made them feel more lost, not less. It showed buildings, but not how people actually move between them.',
    process: [
      { title: 'Shadow', text: 'Followed first-years during move-in week and mapped where they hesitated, doubled back, or asked for help.' },
      { title: 'Map', text: 'Rebuilt directions around landmarks people really use, like the big red doors, instead of building codes.' },
      { title: 'Prototype', text: 'Tested paper prototypes, then clickable ones in Figma and ProtoPie, with twenty students.' },
      { title: 'Extend', text: 'Designed a matching kiosk for the quad so the app and the physical signs speak the same language.' },
    ],
    outcome: 'An app that gives landmark-based directions and a kiosk that mirrors it. In testing, students found their classes faster and said they felt calmer doing it.',
    tools: ['Figma', 'ProtoPie', 'Illustrator', 'Usability testing'],
  },
  {
    slug: 'haul', featured: false,
    title: 'Haul',
    summary: 'A modular bike bag that moves from handlebar to shoulder in one click.',
    tags: ['Soft goods', 'Product', 'Sewing'],
    context: 'Soft Goods Elective',
    role: 'Design, patterning, sewing, hardware', timeline: '6 weeks', team: 'Solo',
    cover: 'images/haul/cover.jpg', coverAlt: 'Haul, a waxed canvas bike bag, clipped to a handlebar',
    problem: 'Bike commuters juggle two bags: one that rides well and one that carries well off the bike. Swapping between them is a daily hassle.',
    process: [
      { title: 'Ride along', text: 'Rode with four commuters and noted every time they fumbled with a strap or a clip.' },
      { title: 'Mechanism', text: 'Designed and 3D-printed a one-handed mount that locks with an audible click.' },
      { title: 'Pattern', text: 'Drafted paper patterns and sewed three muslin versions before cutting any canvas.' },
      { title: 'Build', text: 'Sewed the final bag in waxed canvas with seatbelt webbing and printed hardware.' },
    ],
    outcome: 'One bag that rides tight on the handlebars and becomes a shoulder bag in a second. Testers used it daily for two weeks and kept it afterward.',
    tools: ['Fusion 360', 'Pattern making', 'Industrial sewing', '3D printing'],
  },
];

/* Fabrication page: one section per build. Images live in images/fabrication/.
   stages: photos for the drag-to-scrub view (raw stock to finished), [file, label].
   interviews: optional research notes, shown as text cards (no photos of people).
   groups: process photos, [file, [width, height]]; click any to enlarge. */
const FAB_PROJECTS = [
  {
    slug: 'ramen',
    title: 'Ramen Bowl and Chopsticks',
    kicker: 'Kitchen tool project',
    // Card on the Fabrication page: a 4:3 hero photo (make it the same image as the last stage, so it grows into place when opened)
    summary: 'A handmade cherry ramen bowl and chopsticks that invite a slower, more mindful meal.',
    tags: ['Woodworking', 'Lathe turning', 'Cherry'],
    key: 'ramen-p5',
    text: "Many people overlook the rich, delicate flavors of authentic ramen by reaching for quick options like microwaveable cup noodles, which are often eaten in a rush without appreciating the dish’s complexity and cultural roots. A handmade wooden ramen bowl and custom chopsticks can transform the experience, enhancing the meal’s presentation and encouraging a slower, more mindful way of eating. The natural texture and feel of these tools add depth to enjoying the dish, making it easier to appreciate the care and tradition behind authentic ramen.",
    materials: [['Ramen bowl', 'Cherry'], ['Chopsticks', 'Cherry, black walnut, maple'], ['Chopstick holders', 'Cherry, black walnut, maple']],
    // Process stages for the opened view (drag across the photo), [file, label], 4:3 photos
    stages: [['ramen-p1', 'Sketch'], ['ramen-p2', 'Model'], ['ramen-p3', 'Wood'], ['ramen-p4', 'Mid-process'], ['ramen-p5', 'Final']],
    interviews: [
      { name: 'Taegan', meta: ['Age 19', 'Student', 'Cooks every day'], notes: [
        ['Favorite tools', ['Microplane for zesting lemons: small and efficient']],
        ['Pain points', ['Hard to clean; zest gets stuck', 'Whisk or pizza cutter gets stuck or is hard to store', "Can opener doesn’t work and can’t be cleaned easily"]],
        ['Wishes', ['Better pizza cutter: a multitool with a serrated edge that’s easier to clean']],
        ['Insights', ['Young cooks prioritize aesthetic simplicity and compact design', 'Storage and cleaning convenience are critical', 'Opportunity for space-efficient multifunctional tools for small kitchens']] ] },
      { name: 'Laura', meta: ['Age 49', 'Client, community and employee engagement', 'Cooks every day'], notes: [
        ['Favorite tool', ['Rubber scraper spatula: flexible but not too soft, with an ideal length and rectangular shape', 'Appreciates its versatility for mixing and scraping']],
        ['Pain points', ['Garlic press is hard to clean']],
        ['Wishes', ['A spatula that grips food better for flipping, like eggs', 'A tongs and spatula hybrid for better control']],
        ['Insights', ['Mid-aged home cooks value multifunctionality and efficiency', 'Redesigns should focus on cleanability and grip']] ] },
      { name: 'Adam', meta: ['Age 48', 'Global marketing communications', 'Cooks every day'], notes: [
        ['Favorite tools', ['Can opener', 'Slotted stirring spoon: picks up small amounts of food without liquid']],
        ['Pain points', ['Garlic press and can opener are hard to clean']],
        ['Wishes', ['A can opener that separates into parts for easy cleaning', 'A spatula designed for round pans; straight edges struggle to flip omelets']],
        ['Insights', ['Needs highlight cleanability and ergonomic performance', 'Tools should suit pan curvature and specific tasks like flipping omelets']] ] },
      { name: 'Jean Ellen', meta: ['Age 70s', 'Retired teacher', 'Cooks weekly, during meal prep'], notes: [
        ['Favorite tools', ['Knife, for general use', 'Vegetable peeler, though not good at peeling']],
        ['Pain points', ['Food gets caught in the peeler', 'Appliance cords clutter and tangle']],
        ['Wishes', ['A cord organizer for countertop tools that keeps cords neat during and after use']],
        ['Insights', ['Opportunities in cord management and space-saving storage', 'Tools for seniors should reduce physical strain and visual clutter']] ] },
      { name: 'Neil and Meryl', meta: ['Age 70s', 'Retired optometrist and retired pediatric speech-language pathologist', 'Cook together every day'], notes: [
        ['Favorite tools', ['Neil: knife, reliable, sharp, and versatile', 'Meryl: meat pounder, jar opener, and Dycem, for stability and grip']],
        ['What they value', ['Tools that feel solid, safe, and familiar', 'Low-maintenance designs that are easy to clean and fit comfortably in the hand', 'Tools that extend independence and reduce effort']],
        ['Pain points', ["Lemon squeezer doesn’t work well on different-sized lemons", 'Grater cuts hands and wastes food as pieces get smaller', 'Poorly scaled or slippery tools are hard to handle']],
        ['Wishes', ['A converter that lets a small pot work on a large burner or induction stove', 'Adaptive, safety-focused tools that support dexterity limits with age']],
        ['Insights', ['Aging users value grip, safety, and independence over aesthetics', 'Kitchen tools should fit varying sizes and strengths, be safe to handle, and simplify cleaning and storage', 'Opportunity in assistive kitchen ergonomics: grip-aiding surfaces and adaptive tool heads']] ] },
    ],
    groups: [
      { title: 'Ideation', images: [['ramen-14', [1179, 866]], ['ramen-15', [1044, 701]], ['ramen-16', [1080, 725]], ['ramen-17', [1072, 704]]] },
      { title: 'Mockup', images: [['ramen-01', [1338, 1400]], ['ramen-02', [1186, 1400]], ['ramen-03', [1329, 1400]]] },
      { title: 'Chopsticks and holders', images: [['ramen-09', [1050, 1400]], ['ramen-10', [1050, 1400]], ['ramen-11', [1050, 1400]], ['ramen-12', [1050, 1400]], ['ramen-18', [1050, 1400]], ['ramen-27', [1050, 1400]], ['ramen-28', [1050, 1400]]] },
      { title: 'Turning the bowl', images: [['ramen-04', [1050, 1400]], ['ramen-06', [788, 1400]], ['ramen-07', [1050, 1400]], ['ramen-08', [1050, 1400]], ['ramen-13', [1050, 1400]], ['ramen-19', [1400, 1050]], ['ramen-24', [1050, 1400]], ['ramen-20', [1050, 1400]], ['ramen-21', [788, 1400]], ['ramen-22', [1050, 1400]], ['ramen-23', [788, 1400]], ['ramen-25', [788, 1400]], ['ramen-26', [1400, 1050]]] },
      { title: 'Finished', images: [['ramen-36', [1050, 1400]], ['ramen-38', [1050, 1400]], ['ramen-39', [1050, 1400]], ['ramen-40', [1400, 1050]], ['ramen-41', [1050, 1400]], ['ramen-37', [1050, 1400]], ['ramen-30', [1050, 1400]], ['ramen-33', [1050, 1400]]] },
    ],
  },
  {
    slug: 'chair',
    title: 'Cherry Chair',
    kicker: 'One-board chair challenge',
    summary: 'A chair designed and built from a single 2″ × 8″ × 10′ board of cherry.',
    tags: ['Woodworking', 'Furniture', 'Cherry'],
    key: 'chair-p5',
    text: "The prompt: design and build a chair using only one 2″ × 8″ × 10′ piece of cherry. With a single board to work from, every part of the chair, from the legs and rails to the seat and backrest, had to be planned around what that board could give, so the cut list mattered as much as the sketch.",
    materials: [['Material', 'Cherry'], ['Constraint', 'One 2″ × 8″ × 10′ board']],
    stages: [['chair-p1', 'Sketch'], ['chair-p2', 'Drawing'], ['chair-p3', 'Wood'], ['chair-p4', 'Mid-process'], ['chair-p5', 'Final']],
    groups: [
      { title: 'Sketches and drawings', images: [['chair-01', [1400, 973]], ['chair-02', [973, 1400]], ['chair-03', [1400, 906]], ['chair-04', [1400, 906]], ['chair-05', [1400, 906]]] },
      { title: 'Breaking down the board', images: [['chair-06', [1050, 1400]], ['chair-07', [1050, 1400]], ['chair-08', [1050, 1400]], ['chair-09', [1050, 1400]], ['chair-10', [1050, 1400]], ['chair-11', [1050, 1400]], ['chair-12', [1050, 1400]], ['chair-13', [1050, 1400]]] },
      { title: 'Glue-ups', images: [['chair-14', [1050, 1400]], ['chair-15', [1050, 1400]], ['chair-16', [1050, 1400]], ['chair-17', [1050, 1400]], ['chair-18', [1050, 1400]], ['chair-19', [1050, 1400]]] },
      { title: 'Joinery and assembly', images: [['chair-20', [1050, 1400]], ['chair-21', [1050, 1400]], ['chair-22', [1050, 1400]], ['chair-23', [1050, 1400]], ['chair-24', [1050, 1400]], ['chair-25', [1050, 1400]], ['chair-26', [1050, 1400]], ['chair-27', [1050, 1400]], ['chair-28', [1050, 1400]], ['chair-29', [1050, 1400]], ['chair-30', [1050, 1400]]] },
      { title: 'Finished', images: [['chair-31', [1400, 933]], ['chair-32', [1400, 933]], ['chair-33', [1400, 933]], ['chair-34', [1400, 933]], ['chair-35', [1400, 933]], ['chair-36', [1400, 933]]] },
    ],
  },
  {
    slug: 'lamp',
    title: 'Bent Veneer Lamp',
    kicker: 'Lighting',
    summary: 'A poplar veneer lamp whose grain glows when it’s switched on.',
    tags: ['Woodworking', 'Lighting', '3D printing'],
    key: 'lamp-p5',
    text: "A table lamp made from 1/16″ poplar veneer bent into an 8″ circle. The veneer is thin enough for light to pass through, so the grain glows when the lamp is on. A white acrylic top softens the light, and a custom 3D-printed base lets you remove the bottom to change the bulb.",
    materials: [['Shade', '1/16″ poplar veneer, bent into an 8″ circle'], ['Top', 'White acrylic'], ['Base', 'Custom 3D print, removable for bulb changes']],
    stages: [['lamp-p1', 'Veneer'], ['lamp-p2', 'Bending'], ['lamp-p3', 'Base'], ['lamp-p4', 'Light off'], ['lamp-p5', 'Light on']],
    groups: [
      { title: 'Bending the veneer', images: [['lamp-01', [1050, 1400]], ['lamp-02', [1050, 1400]], ['lamp-03', [1050, 1400]], ['lamp-04', [1050, 1400]], ['lamp-05', [1050, 1400]], ['lamp-06', [1050, 1400]]] },
      { title: 'Shade', images: [['lamp-07', [1050, 1400]], ['lamp-08', [1050, 1400]], ['lamp-09', [1050, 1400]], ['lamp-10', [1050, 1400]], ['lamp-11', [1050, 1400]], ['lamp-12', [1050, 1400]], ['lamp-13', [1050, 1400]], ['lamp-14', [1050, 1400]]] },
      { title: 'Acrylic top', images: [['lamp-15', [1050, 1400]], ['lamp-16', [1050, 1400]]] },
      { title: '3D-printed base', images: [['lamp-17', [1050, 1400]], ['lamp-18', [1050, 1400]], ['lamp-19', [1050, 1400]], ['lamp-20', [1050, 1400]], ['lamp-21', [1050, 1400]], ['lamp-22', [1050, 1400]]] },
      { title: 'Wiring and bulb', images: [['lamp-23', [1050, 1400]], ['lamp-24', [1050, 1400]], ['lamp-25', [1050, 1400]]] },
      { title: 'Finished', images: [['lamp-26', [1400, 1020]], ['lamp-27', [1400, 963]], ['lamp-28', [1400, 933]], ['lamp-29', [1400, 933]], ['lamp-30', [1400, 933]], ['lamp-31', [1400, 933]], ['lamp-32', [1400, 933]], ['lamp-33', [1400, 997]]] },
    ],
  },
  {
    slug: 'padauk',
    title: 'Padauk Lamp',
    kicker: 'Lighting',
    summary: 'A lathe-turned padauk base for a colorful LED bulb.',
    tags: ['Lathe turning', 'Lighting', 'Padauk'],
    key: 'padauk-p5',
    text: 'Lathe-turned padauk base designed to support a colorful LED lightbulb, combining the warmth of natural wood with vibrant modern lighting.',
    materials: [['Base', 'Padauk, lathe-turned'], ['Light', 'Colorful LED bulb']],
    stages: [['padauk-p1', 'Wood'], ['padauk-p2', 'Turning'], ['padauk-p3', 'Base'], ['padauk-p4', 'Wiring'], ['padauk-p5', 'Final']],
    groups: [
      { title: 'Planning and stock', images: [['padauk-01', [1050, 1400]], ['padauk-02', [1050, 1400]], ['padauk-03', [1050, 1400]], ['padauk-04', [1050, 1400]]] },
      { title: 'Turning the base', images: [['padauk-05', [1050, 1400]], ['padauk-06', [1050, 1400]], ['padauk-07', [1050, 1400]], ['padauk-08', [1050, 1400]], ['padauk-09', [1050, 1400]], ['padauk-10', [1050, 1400]], ['padauk-11', [1050, 1400]], ['padauk-12', [1050, 1400]]] },
      { title: 'Wiring', images: [['padauk-13', [1050, 1400]], ['padauk-14', [1050, 1400]], ['padauk-15', [1050, 1400]], ['padauk-16', [1050, 1400]], ['padauk-17', [1050, 1400]]] },
      { title: 'Finished', images: [['padauk-18', [960, 1280]], ['padauk-19', [788, 1400]], ['padauk-20', [1050, 1400]], ['padauk-21', [1050, 1400]], ['padauk-22', [1050, 1400]], ['padauk-23', [1050, 1400]], ['padauk-24', [1050, 1400]], ['padauk-25', [1050, 1400]]] },
    ],
  },
  {
    slug: 'stool',
    title: 'Stool and Side Table',
    kicker: 'Furniture',
    summary: 'A bent and welded steel frame topped with a striped maple and cherry seat.',
    tags: ['Metalwork', 'Welding', 'Woodworking'],
    key: 'stool-p5',
    text: 'A piece that works as both a stool and a side table. Every rod in the frame was bent and welded by hand, then finished in red, and the round top is a glue-up of maple and cherry.',
    materials: [['Frame', 'Steel rod, bent, welded, and finished in red'], ['Top', 'Maple and cherry']],
    stages: [['stool-p1', 'Materials'], ['stool-p2', 'Bending'], ['stool-p3', 'Welding'], ['stool-p4', 'Finishing'], ['stool-p5', 'Final']],
    groups: [
      { title: 'Process', images: [['stool-01', [1050, 1400]], ['stool-02', [1050, 1400]], ['stool-03', [788, 1400]], ['stool-04', [1050, 1400]], ['stool-05', [1050, 1400]], ['stool-06', [1050, 1400]], ['stool-07', [1050, 1400]]] },
      { title: 'Finished', images: [['stool-08', [896, 1200]], ['stool-09', [1050, 1400]]] },
    ],
  },
  {
    slug: 'bead-maze',
    title: 'Wooden Bead Maze Toy',
    kicker: 'Toy design',
    summary: 'An ocean-themed bead maze of welded steel tracks, hand-cut shapes, and colorful wooden beads.',
    tags: ['Welding', 'Woodworking', 'Toy design'],
    key: 'beadmaze-p5',
    text: 'This Wooden Bead Maze Toy is made of welded steel rods, a wooden base, and hand-cut animal shapes, including a fish, seashell, and seaweed. The colorful wooden beads slide along the tracks, creating an interactive and durable toy. Each component, from the beads to the base, creates an interactive and visually delightful piece for young children.',
    materials: [['Tracks', 'Welded steel rods'], ['Base', 'Wood'], ['Shapes', 'Hand-cut wood: fish, seashell, and seaweed'], ['Beads', 'Colorful wooden beads']],
    stages: [['beadmaze-p1', 'Model'], ['beadmaze-p2', 'Welding'], ['beadmaze-p3', 'Fitting'], ['beadmaze-p4', 'Assembly'], ['beadmaze-p5', 'Final']],
    groups: [
      { title: 'Model', images: [['beadmaze-01', [1050, 1400]], ['beadmaze-02', [1050, 1400]], ['beadmaze-03', [1050, 1400]]] },
      { title: 'Welding', images: [['beadmaze-04', [1050, 1400]], ['beadmaze-05', [1050, 1400]], ['beadmaze-06', [1050, 1400]]] },
      { title: 'Fitting and connecting', images: [['beadmaze-07', [1050, 1400]], ['beadmaze-08', [1050, 1400]], ['beadmaze-09', [1050, 1400]], ['beadmaze-10', [1050, 1400]], ['beadmaze-11', [1050, 1400]], ['beadmaze-12', [1050, 1400]], ['beadmaze-13', [1050, 1400]], ['beadmaze-14', [1050, 1400]], ['beadmaze-15', [1050, 1400]], ['beadmaze-16', [1050, 1400]], ['beadmaze-17', [1050, 1400]], ['beadmaze-18', [1050, 1400]], ['beadmaze-19', [1050, 1400]], ['beadmaze-20', [1050, 1400]]] },
      { title: 'Gravity Sketch', images: [['beadmaze-21', [997, 569]], ['beadmaze-22', [1000, 732]], ['beadmaze-23', [1010, 919]]] },
      { title: 'Assembly', images: [['beadmaze-24', [1050, 1400]], ['beadmaze-25', [1050, 1400]], ['beadmaze-26', [1400, 788]], ['beadmaze-27', [1400, 1050]]] },
      { title: 'Finished', images: [['beadmaze-30', [1024, 1024]], ['beadmaze-29', [1024, 1024]], ['beadmaze-28', [896, 1200]], ['beadmaze-31', [949, 1400]]] },
    ],
  },
  {
    slug: 'dovetail-box',
    title: 'Dovetail Box',
    kicker: 'Woodworking',
    summary: 'A cherry box with hand-cut dovetails and a CNC-carved top.',
    tags: ['Woodworking', 'Joinery', 'CNC'],
    key: 'box-p5',
    text: 'A box made of cherry, joined with hand-cut dovetails and finished with a CNC-carved top.',
    materials: [['Box', 'Cherry, with hand-cut dovetails'], ['Top', 'CNC-carved']],
    stages: [['box-p1', 'Dovetails'], ['box-p2', 'CNC top'], ['box-p3', 'Fitting'], ['box-p4', 'Open'], ['box-p5', 'Final']],
    groups: [
      { title: 'Process', images: [['box-01', [788, 1400]], ['box-02', [788, 1400]], ['box-03', [788, 1400]], ['box-04', [1050, 1400]], ['box-05', [1050, 1400]], ['box-06', [1050, 1400]], ['box-07', [1050, 1400]]] },
      { title: 'Finished', images: [['box-08', [1050, 1400]], ['box-09', [986, 1400]], ['box-10', [970, 1400]], ['box-11', [1020, 1400]], ['box-12', [1060, 1400]]] },
    ],
  },
];
// Flattened list of process photos for the enlarged view
const FAB_IMAGES = [];
FAB_PROJECTS.forEach((p) => p.groups.forEach((g) => g.images.forEach(([f, ar]) => FAB_IMAGES.push({ title: `${p.title}: ${g.title.toLowerCase()}`, src: `images/fabrication/${f}.jpg`, ar }))));

/* Renderings page: one section per project. Renders show large; sketches show small underneath.
   Images live in images/renders/. Each item: [file name, [width, height]]. */
const RENDER_SETS = [
  { title: 'Boot “cups with sole”', rows: 2,   // optional: force how many rows the renders use
    renders: [['boot-floating', [1600, 1200]], ['boot-table', [1440, 1080]], ['boot-separate', [1280, 960]], ['boot-colors', [1600, 1200]], ['boot-neutrals', [1600, 1200]], ['boot-warm', [1600, 1200]]] },
  { title: 'Car Header',
    renders: [['car-header-1', [760, 440]], ['car-header-2', [685, 445]], ['car-header-3', [675, 440]]] },
  { title: 'Salt and Pepper Shakers',
    renders: [['shakers-1', [1692, 952]], ['shakers-2', [1151, 952]], ['shakers-3', [975, 952]], ['shakers-4', [1052, 866]], ['shakers-5', [829, 952]], ['shakers-6', [773, 917]]],
    sketches: [['shakers-sketch-1', [1415, 2200]], ['shakers-sketch-2', [1260, 1800]]] },
  { title: 'Flatware',
    renders: [['flatware-1', [1572, 952]], ['flatware-2', [1310, 952]]],
    sketches: [['flatware-sketch-1', [952, 616]], ['flatware-sketch-2', [1020, 568]], ['flatware-sketch-3', [1004, 579]], ['flatware-sketch-4', [399, 1600]], ['flatware-sketch-5', [288, 1600]], ['flatware-sketch-6', [341, 1522]]] },
];
// Flattened list for the enlarged view: every render and sketch, in page order
const RENDERINGS = [];
RENDER_SETS.forEach((set) => {
  (set.renders || []).forEach(([f, ar]) => RENDERINGS.push({ title: set.title, src: `images/renders/${f}.jpg`, ar, kind: 'render' }));
  (set.sketches || []).forEach(([f, ar]) => RENDERINGS.push({ title: `${set.title}, sketch`, src: `images/renders/${f}.jpg`, ar, kind: 'sketch' }));
});

/* Sketches page: one sketchbook table per set. Images live in images/sketches/.
   Each item: [file name, description (used for alt text and the enlarged view), [width, height]].
   Pages scatter across the table automatically. */
const SKETCH_SETS = [
  { title: 'Angle Grinder Exploration', items: [
    ['grinder-1', 'Colored marker study: faceted body and handle', [1600, 770]],
    ['grinder-2', 'Rounded guard and handle study', [1600, 997]],
    ['grinder-3', 'Construction sketch from above', [1600, 983]],
    ['grinder-4', 'Handle form studies', [1600, 1212]],
    ['grinder-5', 'Body and grip form studies', [1600, 1173]],
    ['grinder-6', 'Curved body with side handle', [1600, 843]],
    ['grinder-7', 'Side and front views', [1600, 969]],
  ] },
  { title: 'IID Visualization Techniques', items: [
    ['ind132-boxes', 'Perspective study: stacked and nested boxes', [955, 587]],
    ['ind132-form-1', 'Perspective study: rounded form in sections', [924, 602]],
    ['ind132-form-2', 'Perspective study: rounded form with construction', [1291, 1090]],
    ['ind132-arches-1', 'Arch curve studies', [757, 732]],
    ['ind132-arches-2', 'Arches in a perspective box', [581, 526]],
    ['ind132-arches-3', 'Curved surface studies', [834, 728]],
    ['ind132-arches-4', 'Arched forms in perspective', [812, 740]],
    ['ind132-wave', 'Wave form in a perspective grid', [1489, 1251]],
    ['ind132-hands', 'Hand and spray bottle sequence', [1068, 864]],
    ['ind132-cubes', 'Cube section studies', [992, 770]],
    ['ind132-cylinders', 'Rounded cylinder studies', [967, 728]],
  ] },
  { title: 'Sustainable Product Systems', items: [
    ['ind271-sheet-1', 'Water bottle ideation sketches', [1600, 1056]],
    ['ind271-sheet-2', 'Exploded view and parts list', [1600, 1073]],
    ['ind271-sheet-3', 'Section views of the lid and body', [1600, 1119]],
    ['ind271-sheet-4', 'Form variations and lid details', [1600, 1064]],
    ['ind271-sheet-5', 'Marker rendering with materials', [1600, 1052]],
    ['ind271-materials', 'Materials breakdown', [1600, 1035]],
    ['ind271-moodboard', 'Mood board', [1600, 1035]],
  ] },
];
// Flattened list (used by the enlarged view), with a scattered starting spot and tilt for each page
const SKETCHES = [];
SKETCH_SETS.forEach((set, si) => {
  const n = set.items.length, cols = Math.min(4, n), rows = Math.ceil(n / cols);
  set.items.forEach(([file, title, ar], i) => {
    const wob = (k) => Math.sin((si + 1) * 12.9898 + i * 78.233 + k) * 0.5;   // steady "random" per page
    const col = i % cols, row = Math.floor(i / cols);
    SKETCHES.push({
      title, ar, set: si, src: `images/sketches/${file}.jpg`,
      x: Math.min(1, Math.max(0, (cols > 1 ? col / (cols - 1) : 0.5) + wob(1) * 0.08)),
      y: Math.min(1, Math.max(0, (rows > 1 ? row / (rows - 1) : 0.5) + wob(2) * 0.1)),
      r: Math.round(wob(3) * 14),
    });
  });
});

/* =====================================================================
   B. SETUP + HELPERS
   ===================================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const root = document.documentElement;
const page = document.body.dataset.page || 'home';
const isHome = page === 'home';
const hasGSAP = typeof window.gsap !== 'undefined';
const hasST = hasGSAP && typeof window.ScrollTrigger !== 'undefined';
if (hasST) gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const motionOK = hasGSAP && !reduce;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => a + Math.random() * (b - a);
const cssVar = (n) => getComputedStyle(root).getPropertyValue(n).trim();
const noWidow = (s) => esc(s).replace(/ (\S+)$/, '&nbsp;$1');   // keeps the last two words together
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const homeLink = (hash) => (isHome ? hash : 'index.html' + hash);

// If GSAP didn't load, never leave the page stuck behind the intro
if (!hasGSAP) root.classList.remove('intro-play');

/* Image + quiet placeholder frame. The image fades in once it loads. */
const PH_ICON = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="9" width="38" height="30" rx="3"/><circle cx="17" cy="19" r="4"/><path d="M5 34l11-10 9 8 6-5 12 10"/></svg>';
function media({ src, alt = '', label = '', ar = [4, 3], lazy = true }, cls = '') {
  return `<div class="ph ${cls}" style="--ar:${ar[0]}/${ar[1]}">
    <div class="ph-art" aria-hidden="true">${PH_ICON}</div>
    <span class="ph-label" aria-hidden="true"><b>${esc(label)}</b><span>${esc(src)}</span></span>
    <img src="${esc(src)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async" onload="this.classList.add('is-loaded')">
  </div>`;
}

/* "Coming soon" panel, used for a project card and its opened view */
const soonPanel = (cls) => `<div class="ph soon-panel ${cls}" style="--ar:16/10">
    <div class="soon-inner" aria-hidden="true">
      <span class="soon-tag"><i></i>In progress</span>
      <span class="soon-title">Coming soon</span>
      <span class="soon-sub">Senior capstone</span>
    </div>
  </div>`;

/* Videos with playback controls and sound (no autoplay, no loop). v: { file, caption, poster, portrait } */
const videoHTML = (slug, vids) => `<div class="case-videos has-${vids.length}">${vids.map((v) => `
  <figure class="case-video${v.portrait ? ' is-portrait' : ''}"><video controls playsinline preload="metadata" src="videos/${slug}/${esc(v.file)}"${v.poster ? ` poster="images/${slug}/${esc(v.poster)}.jpg"` : ''}></video>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`).join('')}</div>`;

/* Capstone research snapshot panel (home card and its opened view) */
const snapPanel = (p, cls, withFindings = true) => `<div class="ph snap-panel ${cls}" style="--ar:16/10">
    <div class="snap-inner">
      <div class="snap-main">
        <span class="soon-tag"><i></i>${esc(p.snapshot.status)}</span>
        <p class="snap-q">${noWidow(p.question)}</p>
      </div>
      ${withFindings ? `<ol class="snap-finds" aria-label="What I found">${p.snapshot.findings.map(([t]) => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
    </div>
  </div>`;

/* The four studio objects (also used as section markers). viewBox 0 0 100 100 */
const SVG = {
  knob: `<svg viewBox="0 0 100 100"><circle class="f-orange" cx="50" cy="50" r="48"/>${
    Array.from({ length: 16 }, (_, i) => `<rect class="f-orange-deep" x="48.5" y="3" width="3" height="8" rx="1.5" transform="rotate(${i * 22.5} 50 50)"/>`).join('')
  }<circle class="f-orange-deep" cx="50" cy="50" r="35"/><circle class="f-orange" cx="50" cy="50" r="30"/><rect class="f-paper" x="46" y="14" width="8" height="26" rx="4"/></svg>`,
  tape: `<svg viewBox="0 0 100 100"><circle class="f-tape" cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="1.5"/><circle cx="50" cy="50" r="33" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="1.5"/><circle class="f-tape-deep" cx="50" cy="50" r="27"/><circle class="f-paper" cx="50" cy="50" r="21"/><path class="f-tape" d="M50 2 L78 2 L74 12 Z"/></svg>`,
  block: `<svg viewBox="0 0 100 100"><rect class="f-green" x="4" y="4" width="92" height="92" rx="16"/>${
    [25, 50, 75].map((x) => [25, 50, 75].map((y) => `<circle class="f-green-deep" cx="${x}" cy="${y}" r="6.5"/>`).join('')).join('')
  }</svg>`,
  square: `<svg viewBox="0 0 100 100"><path class="f-blue" d="M8 94 L94 94 L8 8 Z" stroke="#2F5BEA" stroke-width="8" stroke-linejoin="round"/><path class="f-paper" d="M24 80 L62 80 L24 42 Z"/>${
    [20, 32, 44, 56, 68].map((y) => `<rect class="f-paper-a" x="6" y="${y}" width="9" height="2.5" rx="1"/>`).join('')
  }</svg>`,
};

/* =====================================================================
   C. SHARED CHROME: nav, mobile dock + sheet, cursor, footer, toast
   Written once here so every page stays in sync.
   ===================================================================== */
const NAV = [
  { id: 'work', label: 'Projects', href: homeLink('#work') },
  { id: 'fabrication', label: 'More Projects', href: 'fabrication.html' },
  { id: 'renderings', label: 'Renderings', href: 'renderings.html' },
  { id: 'sketches', label: 'Sketches', href: 'sketches.html' },
  { id: 'about', label: 'About', href: homeLink('#about') },
  { id: 'contact', label: 'Contact', href: homeLink('#contact') },
];
const LABELS = { home: 'Home', work: 'Projects', fabrication: 'More Projects', renderings: 'Renderings', sketches: 'Sketches', about: 'About', contact: 'Contact' };
const X_ICON = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

document.body.insertAdjacentHTML('afterbegin', `
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="cursor is-hidden" id="cursor" aria-hidden="true"><span class="cursor-dot"></span><span class="cursor-label"></span></div>
  <header class="site-nav">
    <div class="nav-bg"></div>
    <nav class="nav-inner wrap" aria-label="Main">
      <a class="wordmark" href="${isHome ? '#home' : 'index.html'}" aria-label="Eliana King, home"><span data-svg="knob" aria-hidden="true"></span>Eliana King</a>
      <ul class="nav-links">
        ${NAV.map((n) => `<li><a href="${n.href}" data-id="${n.id}">${n.label}</a></li>`).join('')}
        <li aria-hidden="true" class="nav-indicator"></li>
      </ul>
    </nav>
  </header>
  <div class="dock">
    <span class="dock-current" aria-live="polite"><i aria-hidden="true"></i><span id="dock-label">${LABELS[page] || 'Home'}</span></span>
    <button class="dock-btn" type="button" aria-expanded="false" aria-controls="sheet">Menu</button>
  </div>
  <div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
    <div class="sheet-bg"></div>
    <div class="sheet-panel">
      <ul>
        <li><a href="${isHome ? '#home' : 'index.html'}" data-id="home"><i aria-hidden="true"></i>Home</a></li>
        ${NAV.map((n) => `<li><a href="${n.href}" data-id="${n.id}"><i aria-hidden="true"></i>${n.label}</a></li>`).join('')}
      </ul>
      <button class="btn btn-ghost sheet-close" type="button">Close menu</button>
    </div>
  </div>`);

document.body.insertAdjacentHTML('beforeend', `
  <footer class="site-foot${isHome ? ' on-table' : ''}">
    <div class="wrap foot-inner">
      <span>© 2026 Eliana King</span>
      <ul class="foot-links">
        <li><a href="mailto:${esc(SITE.email)}">Email</a></li>
        <li><a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="${esc(SITE.resume)}" target="_blank" rel="noopener">Resume</a></li>
        ${isHome ? '<li class="only-fine">Psst: type eyk on your keyboard.</li>' : ''}
      </ul>
    </div>
  </footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);

$$('[data-svg]').forEach((el) => { el.innerHTML = SVG[el.dataset.svg]; });

/* Toast message */
const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-shown'), 2800);
}

/* Scroll lock for overlays (keeps layout from jumping) */
let locks = 0;
function lockScroll() {
  if (locks++ === 0) {
    root.style.setProperty('--sbw', (window.innerWidth - root.clientWidth) + 'px');
    root.classList.add('is-locked');
  }
}
function unlockScroll() {
  if (locks > 0 && --locks === 0) root.classList.remove('is-locked');
}

/* Keep Tab focus inside an open overlay */
function trapFocus(container, e) {
  const f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', container).filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* =====================================================================
   D. NAV BEHAVIOR: active state, sliding indicator, dock label, sheet
   ===================================================================== */
const navLinks = $$('.nav-links a');
const sheetLinks = $$('.sheet-panel a');
const indicator = $('.nav-indicator');
const dockLabel = $('#dock-label');
let activeId = null;

function moveIndicator() {
  const link = navLinks.find((a) => a.dataset.id === activeId);
  if (!link) { indicator.style.opacity = '0'; return; }
  indicator.style.opacity = '1';
  indicator.style.transform = `translateX(${link.offsetLeft + 13}px) scaleX(${(link.offsetWidth - 26) / 100})`;
}
function setActive(id) {
  if (id === activeId) return;
  activeId = id;
  [...navLinks, ...sheetLinks].forEach((a) => {
    if (a.dataset.id === id) a.setAttribute('aria-current', isHome ? 'true' : 'page');
    else a.removeAttribute('aria-current');
  });
  moveIndicator();
  const label = LABELS[id] || 'Home';
  if (motionOK && dockLabel.textContent !== label) {
    gsap.fromTo(dockLabel, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out', onStart: () => { dockLabel.textContent = label; } });
  } else dockLabel.textContent = label;
}
if (isHome) {
  // On the home page, the active link follows whichever section is mid-screen
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => io.observe(s));
  setActive('home');
} else {
  setActive(page);
}
window.addEventListener('resize', moveIndicator);
if (document.fonts) document.fonts.ready.then(moveIndicator);

const onScroll = () => root.classList.toggle('nav-scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu sheet
const sheet = $('#sheet');
const dockBtn = $('.dock-btn');
function openSheet() {
  sheet.hidden = false;
  dockBtn.setAttribute('aria-expanded', 'true');
  lockScroll();
  if (motionOK) {
    gsap.fromTo('.sheet-bg', { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo('.sheet-panel', { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'expo.out' });
    gsap.from('.sheet-panel li', { y: 24, opacity: 0, stagger: 0.04, duration: 0.5, ease: 'expo.out', delay: 0.1 });
  }
  sheetLinks[0].focus();
}
function closeSheet(focusBack = true) {
  if (sheet.hidden) return;
  const done = () => { sheet.hidden = true; unlockScroll(); if (focusBack) dockBtn.focus(); };
  dockBtn.setAttribute('aria-expanded', 'false');
  if (motionOK) {
    gsap.to('.sheet-bg', { opacity: 0, duration: 0.25 });
    gsap.to('.sheet-panel', { yPercent: 100, duration: 0.35, ease: 'power3.in', onComplete: done });
  } else done();
}
dockBtn.addEventListener('click', openSheet);
$('.sheet-close').addEventListener('click', () => closeSheet());
$('.sheet-bg').addEventListener('click', () => closeSheet());
sheetLinks.forEach((a) => a.addEventListener('click', (e) => {
  const href = a.getAttribute('href');
  if (!href.startsWith('#')) { closeSheet(false); return; }   // another page: just go
  e.preventDefault();
  closeSheet(false);
  setTimeout(() => { $(href).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); history.replaceState(null, '', href); }, motionOK ? 360 : 0);
}));

/* =====================================================================
   E. CUSTOM CURSOR (mouse only): a dot that turns into a label
   ===================================================================== */
(function initCursor() {
  if (!finePointer) return;
  root.classList.add('has-cursor');
  const cur = $('#cursor');
  const label = $('.cursor-label', cur);
  let x = -100, y = -100, tx = x, ty = y, raf = 0;
  const tick = () => {
    const k = reduce ? 1 : 0.3;
    x += (tx - x) * k; y += (ty - y) * k;
    cur.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) ? requestAnimationFrame(tick) : 0;
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY;
    cur.classList.remove('is-hidden');
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    if (t) {
      label.textContent = t.dataset.cursor;
      cur.classList.add('is-label'); cur.classList.remove('is-link');
      return;
    }
    cur.classList.remove('is-label');
    cur.classList.toggle('is-link', !!e.target.closest('a, button, [role="button"]'));
  });
  document.addEventListener('pointerdown', () => cur.classList.add('is-down'));
  document.addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.documentElement.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
})();

/* =====================================================================
   F. LIGHTBOX (renderings + sketches pages): arrows, swipe, Esc
   ===================================================================== */
const GALLERIES = { renderings: RENDERINGS, sketches: SKETCHES, fabrication: FAB_IMAGES, case: [] };   // "case" fills in when a case study opens
let lb = null, lbFrame = null, lbGallery = null, lbIndex = 0, lbReturn = null;
if (page === 'renderings' || page === 'sketches' || page === 'fabrication' || isHome) {
  document.body.insertAdjacentHTML('beforeend', `
    <div class="lb" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
      <div class="lb-bg"></div>
      <button class="lb-btn lb-close" type="button" aria-label="Close viewer">${X_ICON}</button>
      <button class="lb-btn lb-prev" type="button" aria-label="Previous image"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13 3l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="lb-btn lb-next" type="button" aria-label="Next image"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="lb-frame">
        <div class="lb-media"></div>
        <div class="lb-caprow"><p class="lb-cap"></p><span class="lb-count" aria-live="polite"></span></div>
      </div>
    </div>`);
  lb = $('#lightbox');
  lbFrame = $('.lb-frame', lb);
  $('.lb-close', lb).addEventListener('click', closeLightbox);
  $('.lb-prev', lb).addEventListener('click', () => lbGo(-1));
  $('.lb-next', lb).addEventListener('click', () => lbGo(1));
  $('.lb-bg', lb).addEventListener('click', closeLightbox);
  let sx = null; // swipe on touch screens
  lbFrame.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  lbFrame.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) lbGo(dx < 0 ? 1 : -1);
  });
}
function lbRender() {
  const list = GALLERIES[lbGallery];
  const item = list[lbIndex];
  lbFrame.style.setProperty('--arn', item.ar[0] / item.ar[1]);
  $('.lb-media', lb).innerHTML = media({ src: item.src, alt: item.title, label: item.title, ar: item.ar, lazy: false });
  $('.lb-cap', lb).textContent = lbGallery === 'sketches' ? '' : item.title;   // sketches show without captions
  $('.lb-count', lb).textContent = `${lbIndex + 1} of ${list.length}`;
}
function openLightbox(gallery, index, from) {
  lbGallery = gallery; lbIndex = index; lbReturn = from;
  lbRender();
  lb.hidden = false;
  lockScroll();
  if (motionOK) {
    gsap.fromTo('.lb-bg', { opacity: 0 }, { opacity: 1, duration: 0.35 });
    gsap.fromTo(lbFrame, { opacity: 0, scale: 0.9, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'expo.out' });
    gsap.fromTo('.lb-btn', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, stagger: 0.05, duration: 0.5, ease: 'back.out(2)', delay: 0.15 });
  }
  $('.lb-close', lb).focus({ preventScroll: true });
}
function lbGo(dir) {
  const len = GALLERIES[lbGallery].length;
  lbIndex = (lbIndex + dir + len) % len;
  if (motionOK) {
    gsap.to(lbFrame, { x: -50 * dir, opacity: 0, duration: 0.18, ease: 'power2.in', onComplete: () => {
      lbRender();
      gsap.fromTo(lbFrame, { x: 50 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'expo.out' });
    } });
  } else lbRender();
}
function closeLightbox() {
  if (!lb || lb.hidden) return;
  const done = () => { lb.hidden = true; unlockScroll(); if (lbReturn) lbReturn.focus({ preventScroll: true }); };
  if (motionOK) {
    gsap.to(lbFrame, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in' });
    gsap.to('.lb-bg, .lb-btn', { opacity: 0, duration: 0.3, onComplete: done });
  } else done();
}

/* =====================================================================
   G. HOME PAGE
   ===================================================================== */
let Physics = null;
/* Case study page template, shared by the home page and the More Projects page */
const caseHTML = (p) => {
  GALLERIES.case = [];
  if (p.comingSoon) {
    return `
    <div class="case-hero case-soon-hero">${soonPanel('case-media')}</div>
    <div class="case-inner case-soon">
      <header class="case-fade">
        <p class="case-kicker">Senior capstone, in progress</p>
        <h2 class="case-question" id="case-title" tabindex="-1">${esc(p.question)}</h2>
        <p class="case-note">${esc(p.note)} <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.</p>
      </header>
    </div>`;
  }
  if (p.snapshot) {
    const sn = p.snapshot;
    return `
    <div class="case-hero case-snap-hero">${snapPanel(p, 'case-media', false)}</div>
    <div class="case-inner">
      <header class="case-fade">
        <p class="case-kicker">Senior capstone, in progress</p>
        <h2 class="case-title" id="case-title" tabindex="-1">${esc(p.title)}</h2>
        <p class="case-summary">${noWidow(sn.intro)}</p>
      </header>
      <dl class="case-meta case-fade">
        ${sn.timeline.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
      <section class="case-block case-fade" aria-labelledby="h-methods">
        <div class="case-sec"><h3 id="h-methods">How I researched</h3><div>
          <ul class="snap-methods">${sn.methods.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul>
        </div></div>
      </section>
      <section class="case-block case-fade" aria-labelledby="h-found">
        <div class="case-sec"><h3 id="h-found">What I found</h3><div>
          <ol class="findings snap-findings">${sn.findings.map(([t, d]) => `<li><h5>${esc(t)}</h5><p>${esc(d)}</p></li>`).join('')}</ol>
        </div></div>
      </section>
      <section class="case-block case-fade" aria-labelledby="h-talk">
        <div class="case-sec"><h3 id="h-talk">Talk to me</h3><div>
          <p class="case-note snap-note">${esc(p.note)} <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.</p>
        </div></div>
      </section>
    </div>`;
  }
  const order = PROJECTS.filter((x) => x.featured).length > 1 && p.featured ? PROJECTS.filter((x) => x.featured) : PROJECTS;
  const next = order[(order.indexOf(p) + 1) % order.length];   // "Next project" skips hidden ones
  const SV = { All: 1, Most: 0.75, Half: 0.5, Some: 0.25, None: 0 };
  const extras = (s) => [
    s.findings ? `<ol class="findings">${s.findings.map(([t, d]) => `<li><h5>${esc(t)}</h5><p>${esc(d)}</p></li>`).join('')}</ol>` : '',
    s.table ? `<table class="market dtable"><thead><tr>${s.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${s.table.rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td data-label="${esc(s.table.head[1])}">${esc(b)}</td></tr>`).join('')}</tbody></table>` : '',
    s.survey ? `<div class="survey">${s.survey.map((c) => `<figure class="sv"><figcaption>${esc(c.q)}</figcaption>
      <ul>${c.bars.map(([l, v, tone]) => `<li><span class="sv-l">${esc(l)}</span><span class="sv-track"><span class="sv-bar${tone ? ` is-${tone}` : ''}" style="--v:${SV[v]}"></span></span><span class="sv-v">${esc(v)}</span></li>`).join('')}</ul>
      ${c.note ? `<p class="sv-note">${esc(c.note)}</p>` : ''}</figure>`).join('')}</div>` : '',
    s.quotes ? `<div class="quotes"><h5>${esc(s.quotes.title)}</h5>${s.quotes.items.map((q) => `<blockquote>\u201c${esc(q)}\u201d</blockquote>`).join('')}</div>` : '',
  ].join('');
  const img = (name, alt, label, ar = [4, 3]) => media({ src: `images/${p.slug}/${name}.jpg`, alt, label, ar });
  return `
    <div class="case-hero">${media({ src: p.cover, alt: p.coverAlt, label: `${p.title} cover`, ar: [16, 10], lazy: false }, 'case-media')}</div>
    <div class="case-inner">
      <header class="case-fade">
        ${p.context ? `<p class="case-kicker">${esc(p.context)}</p>` : ''}
        <h2 class="case-title" id="case-title" tabindex="-1">${esc(p.title)}</h2>
        <p class="case-summary">${noWidow(p.summary)}</p>
      </header>
      <dl class="case-meta case-fade">
        ${[['Role', p.role], ['Timeline', p.timeline], ['Team', p.team], ['Tools', p.tools.join(', ')]]
          .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
      ${p.link ? `<p class="case-link case-fade"><a class="btn" href="${esc(p.link.href)}" target="_blank" rel="noopener" data-cursor="Open">${esc(p.link.label)} <span aria-hidden="true">\u2197</span></a></p>` : ''}
      ${p.about ? `<section class="case-block case-fade" aria-labelledby="h-about">
        <div class="case-sec"><h3 id="h-about">${esc(p.about.title)}</h3><div><p class="about-note">${esc(p.about.text)}</p></div></div>
      </section>` : ''}
      ${p.overview ? `<section class="case-block case-fade" aria-labelledby="h-overview">
        <div class="case-sec"><h3 id="h-overview">Overview</h3><div><p>${esc(p.overview)}</p></div></div>
      </section>` : ''}
      ${p.problem ? `<section class="case-block case-fade" aria-labelledby="h-problem">
        <div class="case-sec"><h3 id="h-problem">${esc(p.problemTitle || 'Problem')}</h3><div><p>${esc(p.problem)}</p></div></div>
      </section>` : ''}
      ${p.requirements ? `<section class="case-block case-fade" aria-labelledby="h-req">
        <div class="case-sec"><h3 id="h-req">${esc(p.requirementsTitle || 'Requirements')}</h3><div>
          <ul class="checklist">${p.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div></div>
      </section>` : ''}
      ${p.goals ? `<section class="case-block case-fade" aria-labelledby="h-goals">
        <div class="case-sec"><h3 id="h-goals">My goals</h3><div>
          <ol class="goal-list">${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ol>
        </div></div>
      </section>` : ''}
      ${p.market ? `<section class="case-block case-fade" aria-labelledby="h-market">
        <div class="case-sec"><h3 id="h-market">Market</h3><div>
          ${p.market.intro ? `<p class="market-intro">${esc(p.market.intro)}</p>` : ''}
          <table class="market">
            <thead><tr><th scope="col">${esc((p.market.labels || {}).product || 'Product')}</th><th scope="col">${esc((p.market.labels || {}).base || 'Base')}</th><th scope="col">${esc((p.market.labels || {}).price || 'Price')}</th><th scope="col">${esc((p.market.labels || {}).note || 'What it does')}</th></tr></thead>
            <tbody>${p.market.rows.map((r) => `
              <tr>
                <th scope="row">${esc(r.product)}</th>
                <td data-label="${esc((p.market.labels || {}).base || 'Base')}">${esc(r.base)}</td>
                <td data-label="${esc((p.market.labels || {}).price || 'Price')}"${(p.market.labels || {}).price ? '' : ' class="market-price"'}>${esc(r.price)}</td>
                <td data-label="${esc((p.market.labels || {}).note || 'What it does')}">${esc(r.note)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
          ${p.market.takeaway ? `<p class="market-takeaway"><b>Where ${esc(p.market.fit || p.title.split(' ')[0])} fits:</b> ${esc(p.market.takeaway)}</p>` : ''}
        </div></div>
      </section>` : ''}
      ${p.operations ? `<section class="case-block case-fade" aria-labelledby="h-ops">
        <div class="case-sec"><h3 id="h-ops">Order of operations</h3><div></div></div>
        <ol class="timeline">${p.operations.map(([t, d, pivot]) => `<li${pivot ? ' class="is-pivot"' : ''}><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</li>`).join('')}</ol>
      </section>` : ''}
      <section class="case-block case-fade" aria-labelledby="h-process">
        <div class="case-sec"><h3 id="h-process">Process</h3><div></div></div>
        <ol class="steps">${p.process.map((s, i) => (s.groups || s.wide) ? `
          <li class="step step-wide">
            <h4><span class="step-n">${i + 1}</span>${esc(s.title)}</h4>
            <p>${esc(s.text)}</p>
            ${extras(s)}
            ${s.groupCols ? `<div class="group-grid">` : ''}${(s.groups || []).map((g) => `<div class="step-group">${g.title ? `<h5>${esc(g.title)}</h5>` : ''}
              <div class="gallery${g.wide ? ' is-wide' : ''}${g.cols ? ` cols-${g.cols}` : ''}">${g.images.map(([file, cap, ar = [4, 3]]) => {
                const k = GALLERIES.case.push({ title: cap, src: `images/${p.slug}/${file}.jpg`, ar }) - 1;
                return `<figure class="gfig"><button type="button" class="gfig-btn" data-lb="${k}" data-cursor="Enlarge" aria-label="Enlarge: ${esc(cap)}">${media({ src: `images/${p.slug}/${file}.jpg`, alt: cap, label: cap, ar })}</button>${g.nocap ? '' : `<figcaption>${esc(cap)}</figcaption>`}</figure>`;
              }).join('')}</div>${g.notes ? `<ol class="audit-notes">${g.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ol>` : ''}</div>`).join('')}${s.groupCols ? '</div>' : ''}${s.videos && s.videos.length ? videoHTML(p.slug, s.videos) : ''}
          </li>` : `
          <li class="step">
            ${img(`process-${i + 1}`, `${p.title} process: ${s.title}`, `${p.title}, process ${i + 1}`, s.ar)}
            <h4><span class="step-n">${i + 1}</span>${esc(s.title)}</h4>
            <p>${esc(s.text)}</p>
          </li>`).join('')}
        </ol>
      </section>
      ${p.materials ? `<section class="case-block case-fade" aria-labelledby="h-mat">
        <div class="case-sec"><h3 id="h-mat">Materials</h3><div class="next-cols">
          ${Object.entries(p.materials).map(([k, items]) => `<div><h4>${esc(k)}</h4><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
        </div></div>
      </section>` : ''}
      ${p.details ? `<section class="case-block case-fade" aria-labelledby="h-details">
        <div class="case-sec"><h3 id="h-details">${esc(p.details.title)}</h3><div class="next-cols">
          ${Object.entries(p.details.lists).map(([k, items]) => `<div><h4>${esc(k)}</h4><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
        </div></div>
      </section>` : ''}
      ${(p.sections || []).map((sec, si) => `<section class="case-block case-fade" aria-labelledby="h-sec-${si}">
        <div class="case-sec"><h3 id="h-sec-${si}">${esc(sec.title)}</h3><div class="text-sec">
          ${sec.paras.map((x) => Array.isArray(x) ? `<p><b>${esc(x[0])}.</b> ${esc(x[1])}</p>` : `<p>${esc(x)}</p>`).join('')}
        </div></div>
      </section>`).join('')}
      <section class="case-block case-fade" aria-labelledby="h-outcome">
        <div class="case-sec"><h3 id="h-outcome">Outcome</h3><div><p>${esc(p.outcome)}</p></div></div>
        ${p.videos && p.videos.length ? videoHTML(p.slug, p.videos) : ''}
        ${p.finalShots ? `<div class="gallery cols-2 final-shots">${p.finalShots.map(([file, cap, ar]) => {
          const k = GALLERIES.case.push({ title: cap, src: `images/${p.slug}/${file}.jpg`, ar }) - 1;
          return `<figure class="gfig"><button type="button" class="gfig-btn" data-lb="${k}" data-cursor="Enlarge" aria-label="Enlarge: ${esc(cap)}">${media({ src: `images/${p.slug}/${file}.jpg`, alt: `${p.title}, ${cap.toLowerCase()}`, label: cap, ar })}</button></figure>`;
        }).join('')}</div>` : `
        <div class="outcome-grid has-${p.outcomeImages || 3}">
          ${[img('outcome-1', `${p.title}, final design`, `${p.title}, outcome 1`, [16, 9]),
             img('outcome-2', `${p.title}, detail view`, `${p.title}, outcome 2`),
             img('outcome-3', `${p.title}, in use`, `${p.title}, outcome 3`),
             img('outcome-4', `${p.title}, another view`, `${p.title}, outcome 4`)].slice(0, p.outcomeImages || 3).join('')}
        </div>`}
      </section>
      ${p.nextTime ? `<section class="case-block case-fade" aria-labelledby="h-next">
        <div class="case-sec"><h3 id="h-next">${esc(p.nextTitle || "What I'd do next time")}</h3><div class="next-cols">
          ${Object.entries(p.nextTime).map(([k, items]) => `<div><h4>${esc(k)}</h4><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
        </div></div>
      </section>` : ''}
      <nav class="case-next case-fade" aria-label="Next project">
        <button type="button" class="next-btn" data-next="${next.slug}" data-cursor="Next"><span class="next-label">Next project</span><span class="next-title">${esc(next.title)}</span></button>
      </nav>
    </div>`;
};

let caseEl = null, caseOpen = null, pushedCase = false;
let requestCloseCase = () => {};

if (isHome) {
  /* ---- G1. Content ---- */
  $('#hero-photo').innerHTML = media({ ...SITE.heroPhoto, lazy: false });

  const featured = PROJECTS.filter((p) => p.featured);
  $('#work-count').textContent = `(${featured.length})`;
  $('#project-grid').innerHTML = featured.map((p) => `
    <li class="card${p.comingSoon || p.snapshot ? ' is-wide' : ''}" data-slug="${p.slug}" data-reveal>
      <a class="card-link" href="#case/${p.slug}" data-cursor="${esc(p.cursor || 'View project')}">
        ${p.snapshot ? snapPanel(p, 'card-media') : p.comingSoon ? soonPanel('card-media') : media({ src: p.cover, alt: p.coverAlt, label: `${p.title} cover`, ar: [16, 10] }, 'card-media')}
        <div class="card-row"><h3 class="card-title">${esc(p.title)}</h3></div>
        <p class="card-summary">${noWidow(p.summary)}</p>
        ${p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      </a>
    </li>`).join('');

  const emailLink = $('#email-link');
  emailLink.href = `mailto:${SITE.email}`;
  emailLink.textContent = SITE.email;
  $('#link-linkedin').href = SITE.linkedin;
  $('#link-instagram').href = SITE.instagram;
  $('#ig-handle').textContent = SITE.instagramHandle;
  $('#link-resume').href = SITE.resume;
  $('#copy-email').addEventListener('click', () => {
    const fail = () => toast(`Couldn't copy. The address is ${SITE.email}`);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SITE.email).then(() => toast('Email copied'), fail);
    else fail();
  });

  /* ---- Showreel: still frame for reduced motion; pause while off screen to save battery ---- */
  const reel = $('.reel-video');
  if (reel) {
    if (reduce) { reel.removeAttribute('autoplay'); reel.pause(); }
    else {
      new IntersectionObserver(([en]) => {
        if (en.isIntersecting) { const p = reel.play(); if (p && p.catch) p.catch(() => {}); }
        else reel.pause();
      }, { threshold: 0.1 }).observe(reel);
    }
  }

  /* ---- G2. Hero name: letters pop and change color when touched ---- */
  $$('.name-line').forEach((line) => {
    line.innerHTML = [...line.textContent.trim()].map((c) => `<span class="ch">${c}</span>`).join('');
  });
  const letters = $$('.hero-name .ch');
  // Colors the letters flash when they bounce. Edit or add hex codes here.
  const letterColors = ['#450E9E', '#316479', '#429BBD', '#B3CAD6'];
  const inkColor = cssVar('--ink');
  const popLetter = (ch, delay = 0) => {
    if (!motionOK || gsap.isTweening(ch)) return;
    gsap.timeline({ delay })
      .to(ch, { yPercent: -22, rotation: rand(-14, 14), scale: 1.08, color: letterColors[Math.floor(Math.random() * letterColors.length)], duration: 0.22, ease: 'power2.out' })
      .to(ch, { yPercent: 0, rotation: 0, scale: 1, duration: 1, ease: 'elastic.out(1, 0.35)' })
      .to(ch, { color: inkColor, duration: 0.6 }, '-=0.3');
  };
  letters.forEach((ch) => ch.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') popLetter(ch); }));
  $('#hero-name').addEventListener('click', () => letters.forEach((ch, i) => popLetter(ch, i * 0.05)));

  /* ---- G3. The table: tiny physics so you can pick things up and toss them ---- */
  Physics = (() => {
    const box = $('#playground');
    const arena = $('#arena');
    const G = 2400;          // gravity (px/s²)
    const BOUNCE = 0.42;     // how bouncy collisions are
    const bodies = [];
    let W = 0, H = 0, floor = 0, ceil = 0, raf = 0, last = 0, visible = false, calm = 0, released = false;
    const kinds = { knob: { round: true, fit: 1 }, tape: { round: true, fit: 1 }, block: { round: false, fit: 0.9 }, square: { round: false, fit: 0.84 } };
    const baseSize = () => (window.innerWidth < 720 ? 60 : window.innerWidth < 1100 ? 80 : 96);

    const measure = () => { W = box.clientWidth; H = box.clientHeight; floor = H - 16; ceil = 8; };
    const render = (b) => { b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.a}rad)`; };

    function add(type, x, y, mult = 1) {
      const el = document.createElement('div');
      el.className = 'obj';
      el.dataset.cursor = 'Drag';
      el.innerHTML = SVG[type];
      const size = baseSize() * mult;
      el.style.width = el.style.height = size + 'px';
      arena.appendChild(el);
      const b = { el, type, r: size / 2, cr: (size / 2) * kinds[type].fit, round: kinds[type].round, x, y, vx: 0, vy: 0, a: 0, va: 0, drag: false, mult };
      bodies.push(b);
      bindDrag(b);
      render(b);
      return b;
    }

    function step(now) {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      for (const b of bodies) {
        if (b.drag) continue;
        b.vy += G * dt;
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
        if (b.x - b.cr < 0) { b.x = b.cr; b.vx = Math.abs(b.vx) * BOUNCE; b.va *= -0.6; }
        if (b.x + b.cr > W) { b.x = W - b.cr; b.vx = -Math.abs(b.vx) * BOUNCE; b.va *= -0.6; }
        if (b.y - b.cr < ceil && b.vy < 0) { b.y = ceil + b.cr; b.vy = Math.abs(b.vy) * BOUNCE; }
        if (b.y + b.cr >= floor) {
          b.y = floor - b.cr;
          if (b.vy > 0) b.vy = -b.vy * BOUNCE;
          if (Math.abs(b.vy) < 90) b.vy = 0;
          if (b.round) { b.vx *= Math.pow(0.25, dt); b.va = b.vx / b.r; }
          else {
            // flat things slide to a stop and settle onto a side
            b.vx *= Math.pow(0.02, dt);
            const q = Math.PI / 2, target = Math.round(b.a / q) * q;
            b.va = (target - b.a) * 10;
          }
          if (Math.abs(b.vx) < 3) b.vx = 0;
        } else {
          b.va *= Math.pow(0.5, dt);
        }
      }
      // circle-vs-circle collisions (a held object acts like a heavy paddle)
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const A = bodies[i], B = bodies[j];
          const dx = B.x - A.x, dy = B.y - A.y, min = A.cr + B.cr;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, overlap = min - d;
          const ma = A.drag ? 0 : 1, mb = B.drag ? 0 : 1, tot = ma + mb;
          if (!tot) continue;
          A.x -= nx * overlap * (ma / tot); A.y -= ny * overlap * (ma / tot);
          B.x += nx * overlap * (mb / tot); B.y += ny * overlap * (mb / tot);
          const vn = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
          if (vn < 0) {
            const jn = (-(1 + BOUNCE) * vn) / tot;
            A.vx -= jn * nx * ma; A.vy -= jn * ny * ma;
            B.vx += jn * nx * mb; B.vy += jn * ny * mb;
          }
        }
      }
      let moving = false;
      for (const b of bodies) {
        render(b);
        if (b.drag || Math.abs(b.vx) > 4 || Math.abs(b.vy) > 30 || Math.abs(b.va) > 0.03) moving = true;
      }
      calm = moving ? 0 : calm + 1;
      if (calm < 20 && visible) raf = requestAnimationFrame(step);
    }
    function wake() {
      if (reduce) return;
      calm = 0;
      if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(step); }
    }

    function bindDrag(b) {
      let samples = [], ox = 0, oy = 0;
      b.el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const r = box.getBoundingClientRect();
        b.drag = true;
        b.el.setPointerCapture(e.pointerId);
        b.el.classList.add('is-held');
        b.el.style.zIndex = '2';
        ox = e.clientX - r.left - b.x; oy = e.clientY - r.top - b.y;
        samples = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
        b.vx = b.vy = 0;
        wake();
      });
      b.el.addEventListener('pointermove', (e) => {
        if (!b.drag) return;
        const r = box.getBoundingClientRect();
        const nx = clamp(e.clientX - r.left - ox, b.cr, W - b.cr);
        const ny = clamp(e.clientY - r.top - oy, ceil + b.cr, floor - b.cr);
        const t = performance.now();
        samples.push({ x: e.clientX, y: e.clientY, t });
        while (samples.length > 2 && t - samples[0].t > 90) samples.shift();
        const s0 = samples[0], sdt = Math.max((t - s0.t) / 1000, 0.008);
        b.vx = (e.clientX - s0.x) / sdt; b.vy = (e.clientY - s0.y) / sdt;
        b.a += (nx - b.x) * 0.012;   // a little spin as you drag
        b.x = nx; b.y = ny;
        render(b);
      });
      const end = () => {
        if (!b.drag) return;
        b.drag = false;
        b.el.classList.remove('is-held');
        b.el.style.zIndex = '';
        const lastS = samples[samples.length - 1];
        if (!lastS || performance.now() - lastS.t > 80) { b.vx = 0; b.vy = 0; }   // held still, so just drop it
        b.vx = clamp(b.vx, -2800, 2800); b.vy = clamp(b.vy, -2800, 2800);
        b.va = (b.vx / b.r) * 0.6;
        if (reduce) { b.y = floor - b.cr; b.vx = b.vy = 0; render(b); }
        wake();
      };
      b.el.addEventListener('pointerup', end);
      b.el.addEventListener('pointercancel', end);
    }

    // Objects drop onto the table the first time you scroll down to it
    function release() {
      if (released) return;
      released = true;
      if (!motionOK) { bodies.forEach((b) => { b.el.style.opacity = ''; }); return; }
      bodies.forEach((b, i) => {
        b.y = ceil + b.cr + i * 24;
        b.vx = rand(-140, 140);
        b.a = rand(-0.5, 0.5);
        b.el.style.opacity = '';
        render(b);
        gsap.from(b.el, { opacity: 0, duration: 0.25, delay: i * 0.05 });
      });
      wake();
    }

    function init() {
      measure();
      const xs = W < 720 ? [0.2, 0.42, 0.64, 0.84] : [0.34, 0.48, 0.62, 0.78];
      ['knob', 'block', 'square', 'tape'].forEach((t, i) => {
        const b = add(t, xs[i] * W, 0);
        b.y = floor - b.cr;
        if (motionOK) b.el.style.opacity = '0';
        render(b);
      });
      new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && en.intersectionRatio >= 0.35) release();
        if (visible) wake();
      }, { threshold: [0, 0.35] }).observe(box);
      let rt;
      window.addEventListener('resize', () => {
        clearTimeout(rt);
        rt = setTimeout(() => {
          const oldW = W;
          measure();
          const s = baseSize();
          bodies.forEach((b) => {
            const size = s * b.mult;
            b.el.style.width = b.el.style.height = size + 'px';
            b.r = size / 2; b.cr = b.r * kinds[b.type].fit;
            b.x = clamp(oldW ? (b.x / oldW) * W : b.x, b.cr, W - b.cr);
            b.y = Math.min(b.y, floor - b.cr);
            render(b);
          });
          wake();
        }, 150);
      });
    }

    // Easter egg: empty the parts drawer onto the table
    function rain() {
      measure();
      release();
      const types = Object.keys(kinds), extras = [];
      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          const b = add(types[i % 4], rand(0.08, 0.92) * W, 0, rand(0.45, 0.7));
          b.y = reduce ? floor - b.cr : ceil + b.cr + rand(0, 40);
          b.vx = rand(-250, 250);
          b.a = rand(-1, 1);
          render(b);
          extras.push(b);
          wake();
        }, reduce ? 0 : i * 80);
      }
      setTimeout(() => { // tidy the extras away after a while
        extras.forEach((b) => {
          const remove = () => { b.el.remove(); bodies.splice(bodies.indexOf(b), 1); };
          if (motionOK) gsap.to(b.el, { opacity: 0, duration: 0.6, onComplete: remove }); else remove();
        });
      }, 20000);
    }
    init();
    return { rain, box };
  })();

  /* ---- G4. Project cards → case study (the cover grows into the page) ---- */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="case" id="case" role="dialog" aria-modal="true" aria-labelledby="case-title" hidden>
      <div class="case-bg"></div>
      <div class="case-scroll">
        <div class="case-top">
          <span class="case-crumb">Projects / <b id="case-crumb-title"></b></span>
          <button class="btn btn-ghost btn-sm case-close" type="button">${X_ICON} Close</button>
        </div>
        <div id="case-body"></div>
      </div>
    </div>`);
  caseEl = $('#case');
  const caseBody = $('#case-body');
  const caseScroll = $('.case-scroll', caseEl);
  const baseTitle = document.title;
  let hiddenCard = null, caseReturnFocus = null;

  const coverOf = (slug) => $(`.card[data-slug="${slug}"] .card-media`);
  const flipFrom = (a, b) => ({ x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: '0 0' });
  const fill = (p) => {
    caseBody.innerHTML = caseHTML(p);
    $('#case-crumb-title').textContent = p.title;
    document.title = `${p.title} | Eliana King`;
    caseReturnFocus = $(`.card[data-slug="${p.slug}"] .card-link`);
  };

  const openCase = (slug, fromCard) => {
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p || caseOpen === slug) return;
    caseOpen = slug;
    fill(p);
    caseEl.hidden = false;
    caseScroll.scrollTop = 0;
    lockScroll();
    const cover = coverOf(slug);
    const target = $('.case-media', caseEl);
    if (motionOK) {
      const card = fromCard && cover ? cover.getBoundingClientRect() : null;
      gsap.set('.case-fade', { opacity: 0, y: 30 });
      gsap.fromTo('.case-bg', { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
      gsap.fromTo('.case-top > *', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.4 });
      if (card) {
        hiddenCard = cover; cover.style.visibility = 'hidden';
        gsap.fromTo(target, flipFrom(card, target.getBoundingClientRect()), { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.85, ease: 'expo.inOut', clearProps: 'transform' });
      } else {
        gsap.fromTo(target, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' });
      }
      gsap.to('.case-fade', { opacity: 1, y: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', delay: card ? 0.55 : 0.2 });
    }
    $('.case-close', caseEl).focus({ preventScroll: true });
  };

  const closeCase = () => {
    if (!caseOpen) return;
    const slug = caseOpen;
    caseOpen = null;
    const cover = coverOf(slug);
    const target = $('.case-media', caseEl);
    const done = () => {
      caseEl.hidden = true;
      caseBody.innerHTML = '';
      if (hasGSAP) gsap.set(caseEl.children, { clearProps: 'opacity' });
      if (hiddenCard) { hiddenCard.style.visibility = ''; hiddenCard = null; }
      unlockScroll();
      document.title = baseTitle;
      if (caseReturnFocus) caseReturnFocus.focus({ preventScroll: true });
    };
    if (motionOK && cover && target) {
      // make sure the card is on screen behind the overlay, then fly back into it
      const cr = cover.getBoundingClientRect();
      if (cr.bottom < 0 || cr.top > window.innerHeight) {
        window.scrollTo({ top: window.scrollY + cr.top - (window.innerHeight - cr.height) / 2, behavior: 'instant' });
      }
      if (hiddenCard && hiddenCard !== cover) hiddenCard.style.visibility = '';
      hiddenCard = cover; cover.style.visibility = 'hidden';
      gsap.to('.case-fade, .case-top > *', { opacity: 0, duration: 0.25 });
      gsap.to('.case-bg', { opacity: 0, duration: 0.45, delay: 0.3 });
      gsap.to(target, { ...flipFrom(cover.getBoundingClientRect(), target.getBoundingClientRect()), duration: 0.75, ease: 'expo.inOut', onComplete: done });
    } else if (motionOK) {
      gsap.to(caseEl.children, { opacity: 0, duration: 0.35, onComplete: done });   // project isn't on the home page, so just fade
    } else done();
  };

  // "Next project" swaps the content in place
  const swapCase = (slug) => {
    const p = PROJECTS.find((x) => x.slug === slug);
    history.replaceState(history.state, '', `#case/${slug}`);
    const apply = () => {
      if (hiddenCard) { hiddenCard.style.visibility = ''; hiddenCard = null; }
      caseOpen = slug;
      fill(p);
      caseScroll.scrollTop = 0;
      if (motionOK) {
        gsap.from('.case-media', { opacity: 0, y: 30, duration: 0.6, ease: 'expo.out' });
        gsap.from('.case-fade', { opacity: 0, y: 30, stagger: 0.06, duration: 0.8, ease: 'expo.out', delay: 0.1 });
      }
      $('#case-title').focus({ preventScroll: true });
    };
    if (motionOK) gsap.to(caseBody, { opacity: 0, duration: 0.25, onComplete: () => { apply(); gsap.set(caseBody, { opacity: 1 }); } });
    else apply();
  };

  $('#project-grid').addEventListener('click', (e) => {
    const link = e.target.closest('.card-link');
    if (!link || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const slug = link.closest('.card').dataset.slug;
    history.pushState({ case: slug }, '', `#case/${slug}`);
    pushedCase = true;
    openCase(slug, true);
  });
  requestCloseCase = () => {
    if (pushedCase) { pushedCase = false; history.back(); }   // popstate closes it
    else { history.replaceState(null, '', location.pathname + location.search + '#work'); closeCase(); }
  };
  $('.case-close', caseEl).addEventListener('click', () => requestCloseCase());
  caseEl.addEventListener('click', (e) => {
    const nb = e.target.closest('.next-btn');
    if (nb) swapCase(nb.dataset.next);
    const g = e.target.closest('.gfig-btn');
    if (g) openLightbox('case', +g.dataset.lb, g);
  });
  window.addEventListener('popstate', () => {
    const m = location.hash.match(/^#case\/([\w-]+)/);
    if (m && caseOpen !== m[1]) openCase(m[1], false);
    else if (!m && caseOpen) { pushedCase = false; closeCase(); }
  });

  /* ---- G5. Intro + hero entrance ---- */
  const heroIn = () => {
    if (!motionOK) return;
    gsap.timeline()
      .from('.hero-hello', { y: 20, opacity: 0, duration: 0.6, ease: 'expo.out' })
      .from(letters, { yPercent: 60, opacity: 0, rotation: () => rand(-20, 20), duration: 1, ease: 'expo.out', stagger: 0.04 }, '-=0.45')
      .from('.hero-intro, .hero-cta', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, '-=0.7')
      // the photo has a CSS hover transition, so pause it while GSAP moves the photo in
      .fromTo('.polaroid', { y: 80, rotation: 14, opacity: 0 }, {
        y: 0, rotation: 3, opacity: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform,opacity',
        onStart: () => { $('.polaroid').style.transition = 'none'; },
        onComplete: () => { $('.polaroid').style.transition = ''; },
      }, '-=0.9');
  };
  const intro = $('#intro');
  if (intro && root.classList.contains('intro-play')) {
    lockScroll();
    const tl = gsap.timeline({
      onComplete: () => {
        intro.remove();
        root.classList.remove('intro-play');
        unlockScroll();
        try { sessionStorage.setItem('ek-intro-seen', '1'); } catch (e) {}
        heroIn();
      },
    });
    tl.from('.box', { scale: 0.6, rotation: -10, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' })
      .to('.box-tape', { scaleY: 0, duration: 0.4, ease: 'power2.in' }, '+=0.05')
      .to('.flap-l', { rotationY: -168, duration: 0.55, ease: 'power3.inOut' }, '-=0.02')
      .to('.flap-r', { rotationY: 168, duration: 0.55, ease: 'power3.inOut' }, '<')
      .fromTo('.intro-name', { y: 40, scale: 0.4, opacity: 0 }, { y: -150, scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' }, '-=0.3')
      .to('.intro-stage', { scale: 1.08, opacity: 0, duration: 0.35, ease: 'power2.in' }, '+=0.3')
      .to(intro, { opacity: 0, duration: 0.25 }, '-=0.1');
    const skip = () => tl.progress(1);
    intro.addEventListener('click', skip);
    document.addEventListener('keydown', skip, { once: true });
  } else {
    if (intro) intro.remove();
    heroIn();
  }

  // Deep link straight to a case study, e.g. yoursite.com/#case/pause
  const deep = location.hash.match(/^#case\/([\w-]+)/);
  if (deep) openCase(deep[1], false);
}

/* Balanced photo rows (Renderings and Fabrication): each row fills the full width at an even height */
const fitRows = () => {
  $$('.jrow-renders').forEach((row) => {
    const items = $$('.jitem', row), W = row.clientWidth, gap = W < 600 ? 10 : 16;
    const ars = items.map((el) => parseFloat(el.style.getPropertyValue('--arn')));
    const target = W < 600 ? W : clamp(W * 0.28, 220, 360);          // ideal row height
    const total = ars.reduce((t, a) => t + a, 0);
    const perPhoneRow = +row.dataset.phonePer || 1;   // photos per row on phones
    const n = W < 600 ? Math.ceil(items.length / perPhoneRow) : Math.max(1, Math.min(items.length, +row.dataset.rows || Math.round(total * target / W)));
    const rows = Array.from({ length: n }, () => ({ sum: 0, idx: [] }));
    if (row.dataset.inOrder) {
      // keep photos in sequence: fill each row in turn until it holds its share of the width
      let r = 0, acc = 0;
      ars.forEach((a, i) => {
        if (r < n - 1 && rows[r].idx.length && acc + a / 2 > (total * (r + 1)) / n) r++;
        rows[r].sum += a; rows[r].idx.push(i); acc += a;
      });
    } else {
      ars.map((a, i) => [a, i]).sort((x, y) => y[0] - x[0]).forEach(([a, i]) => {   // widest first, into the lightest row
        const r = rows.reduce((m, x) => (x.sum < m.sum ? x : m)); r.sum += a; r.idx.push(i);
      });
    }
    rows.sort((x, y) => Math.min(...x.idx) - Math.min(...y.idx));
    const order = [];
    rows.forEach((r) => {
      r.idx.sort((x, y) => x - y);
      const h = (W - gap * (r.idx.length - 1)) / r.sum;
      r.idx.forEach((i) => { items[i].style.width = (ars[i] * h) + 'px'; items[i].style.height = h + 'px'; order.push(items[i]); });
    });
    order.forEach((el) => row.appendChild(el));   // keep rows together in reading order
  });
};

const watchRows = () => {
  fitRows();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitRows, 120); });
};

/* =====================================================================
   H. FABRICATION PAGE: move across a photo to step through the build
   ===================================================================== */
if (page === 'fabrication') {
  // where each project's photos start in the shared enlarged-view list
  const starts = []; let acc = 0;
  FAB_PROJECTS.forEach((p) => { starts.push(acc); p.groups.forEach((g) => { acc += g.images.length; }); });

  const projectHTML = (p, pi) => {
    let k = 0;   // photo numbers restart for each project
    const tile = ([f, ar], title) => {
      const i = k++;
      return `<button class="jitem" type="button" data-index="${i}" data-cursor="Open" style="--arn:${(ar[0] / ar[1]).toFixed(3)}" aria-label="Enlarge: ${esc(title)}">
        ${media({ src: `images/fabrication/${f}.jpg`, alt: title, label: title, ar })}</button>`;
    };
    return `
    <article class="fab-project">
      <div class="fab-intro">
        <div class="fab-copy case-fade">
          ${p.kicker ? `<p class="case-kicker">${esc(p.kicker)}</p>` : ''}
          <h2 class="fab-title" id="case-title" tabindex="-1">${esc(p.title)}</h2>
          <p class="fab-text">${esc(p.text)}</p>
          ${p.materials ? `<dl class="fab-materials">${p.materials.map(([x, y]) => `<div><dt>${esc(x)}</dt><dd>${esc(y)}</dd></div>`).join('')}</dl>` : ''}
        </div>
        <div class="fab">
          <div class="fab-media" data-cursor="Scrub" aria-hidden="true">
            ${p.stages.map(([f, label], j) => media({ src: `images/fabrication/${f}.jpg`, alt: `${p.title}, ${label.toLowerCase()}`, label, ar: [4, 3], lazy: false }, j === p.stages.length - 1 ? 'is-active' : '')).join('')}
          </div>
          <div class="fab-progress case-fade" aria-hidden="true"><span></span></div>
          <ol class="fab-steps case-fade" style="--n:${p.stages.length}" aria-label="${esc(p.title)} build stages">
            ${p.stages.map(([, label], j) => `<li><button type="button" aria-pressed="${j === p.stages.length - 1}">${j + 1}. ${esc(label)}</button></li>`).join('')}
          </ol>
        </div>
      </div>
      ${p.interviews ? `<section class="fab-block case-fade" aria-label="Research interviews">
        <h3 class="fab-h3">Research interviews</h3>
        <div class="interviews">${p.interviews.map((v) => `
          <div class="interview">
            <h4>${esc(v.name)}</h4>
            <p class="interview-meta">${v.meta.map(esc).join('<br>')}</p>
            ${v.notes.map(([h, items]) => `<h5>${esc(h)}</h5><ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}
          </div>`).join('')}</div>
      </section>` : ''}
      <section class="fab-block case-fade" aria-label="Process photos">
        <h3 class="fab-h3">Process</h3>
        ${p.groups.map((g) => `<div class="fab-group"><h5 class="fab-group-title">${esc(g.title)}</h5>
          <div class="jrow jrow-renders" data-phone-per="2" data-in-order="1">${g.images.map((im) => tile(im, `${p.title}: ${g.title.toLowerCase()}`)).join('')}</div></div>`).join('')}
      </section>
    </article>`;
  };

  // drag across the photo to step through the build
  const initScrub = (fab) => {
    const stages = $$('.ph', fab), btns = $$('.fab-steps button', fab);
    const bar = $('.fab-progress span', fab), mediaBox = $('.fab-media', fab);
    const n = stages.length;
    let idx = stages.findIndex((s) => s.classList.contains('is-active'));
    const set = (i) => {
      if (i === idx) return;
      idx = i;
      stages.forEach((s, j) => s.classList.toggle('is-active', j === i));
      btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      bar.style.transform = `scaleX(${(i + 1) / n})`;
    };
    mediaBox.addEventListener('pointermove', (e) => {
      const r = mediaBox.getBoundingClientRect();
      set(clamp(Math.floor(((e.clientX - r.left) / r.width) * n), 0, n - 1));
    });
    btns.forEach((b, j) => b.addEventListener('click', () => set(j)));
  };

  // project cards, like the home page
  const MORE_CASES = PROJECTS.filter((p) => p.morePage);   // full case studies listed on this page (e.g. Trace)
  $('#fab-projects').innerHTML = `<ul class="projects fab-cards">${FAB_PROJECTS.map((p) => `
    <li class="card" data-slug="${p.slug}" data-reveal>
      <a class="card-link" href="#fab/${p.slug}" data-cursor="View project">
        ${media({ src: `images/fabrication/${p.key}.jpg`, alt: p.title, label: `${p.title} hero photo`, ar: [4, 3] }, 'card-media')}
        <div class="card-row"><h3 class="card-title">${esc(p.title)}</h3></div>
        <p class="card-summary">${esc(p.summary || '')}</p>
        ${p.tags && p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      </a>
    </li>`).join('')}${MORE_CASES.map((p) => `
    <li class="card" data-slug="${p.slug}" data-reveal>
      <a class="card-link" href="#fab/${p.slug}" data-cursor="View project">
        ${media({ src: p.cover, alt: p.coverAlt || p.title, label: `${p.title} cover`, ar: [4, 3] }, 'card-media')}
        <div class="card-row"><h3 class="card-title">${esc(p.title)}</h3></div>
        <p class="card-summary">${noWidow(p.summary || '')}</p>
        ${p.tags && p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      </a>
    </li>`).join('')}</ul>`;

  // the opened view reuses the case study overlay
  document.body.insertAdjacentHTML('beforeend', `
    <div class="case" id="case" role="dialog" aria-modal="true" aria-labelledby="case-title" hidden>
      <div class="case-bg"></div>
      <div class="case-scroll">
        <div class="case-top">
          <span class="case-crumb">More Projects / <b id="case-crumb-title"></b></span>
          <button class="btn btn-ghost btn-sm case-close" type="button">${X_ICON} Close</button>
        </div>
        <div class="case-inner fab-case" id="case-body"></div>
      </div>
    </div>`);
  caseEl = $('#case');
  const body = $('#case-body'), scroller = $('.case-scroll', caseEl), baseTitle = document.title;
  let pushed = false, hidden = null, returnFocus = null;
  const coverOf = (slug) => $(`.card[data-slug="${slug}"] .card-media`);
  const flipFrom = (a, b) => ({ x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: '0 0' });

  const open = (slug, fromCard) => {
    const pi = FAB_PROJECTS.findIndex((x) => x.slug === slug);
    const cp = MORE_CASES.find((x) => x.slug === slug);   // a full case study, like Trace
    if ((pi < 0 && !cp) || caseOpen === slug) return;
    const p = cp || FAB_PROJECTS[pi];
    caseOpen = slug;
    if (cp) { body.className = ''; body.innerHTML = caseHTML(cp); }
    else {
      body.className = 'case-inner fab-case';
      GALLERIES.fabrication = FAB_IMAGES.slice(starts[pi], pi + 1 < starts.length ? starts[pi + 1] : FAB_IMAGES.length);   // enlarged view stays within this project
      body.innerHTML = projectHTML(p, pi);
    }
    $('#case-crumb-title').textContent = p.title;
    document.title = `${p.title} | Eliana King`;
    returnFocus = $(`.card[data-slug="${slug}"] .card-link`);
    caseEl.hidden = false; scroller.scrollTop = 0; lockScroll();
    // photos already downloaded (like the cover) show instantly instead of fading in
    $$('img', body).forEach((im) => { if (im.complete && im.naturalWidth) { im.style.transition = 'none'; im.classList.add('is-loaded'); } });
    if (!cp) initScrub($('.fab', body));
    fitRows();
    const cover = coverOf(slug), target = $('.fab-media', body) || $('.case-media', body);
    if (motionOK) {
      const card = fromCard && cover ? cover.getBoundingClientRect() : null;
      gsap.set('.case-fade', { opacity: 0, y: 30 });
      gsap.fromTo('.case-bg', { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
      gsap.fromTo('.case-top > *', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.4 });
      if (card) {
        hidden = cover; cover.style.visibility = 'hidden';
        gsap.fromTo(target, flipFrom(card, target.getBoundingClientRect()), { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.85, ease: 'expo.inOut', clearProps: 'transform' });
      } else gsap.fromTo(target, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' });
      gsap.to('.case-fade', { opacity: 1, y: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', delay: card ? 0.5 : 0.2 });
    }
    $('.case-close', caseEl).focus({ preventScroll: true });
  };
  const close = () => {
    if (!caseOpen) return;
    const slug = caseOpen; caseOpen = null;
    const cover = coverOf(slug), target = $('.fab-media', body) || $('.case-media', body);
    const done = () => {
      caseEl.hidden = true; body.innerHTML = '';
      if (hasGSAP) gsap.set(caseEl.children, { clearProps: 'opacity' });
      if (hidden) { hidden.style.visibility = ''; hidden = null; }
      unlockScroll(); document.title = baseTitle;
      if (returnFocus) returnFocus.focus({ preventScroll: true });
    };
    if (motionOK && cover && target) {
      const cr = cover.getBoundingClientRect();
      if (cr.bottom < 0 || cr.top > window.innerHeight) window.scrollTo({ top: window.scrollY + cr.top - (window.innerHeight - cr.height) / 2, behavior: 'instant' });
      $$('.fab-media .ph', body).forEach((x, j, all) => x.classList.toggle('is-active', j === all.length - 1));   // end on the hero photo
      hidden = cover; cover.style.visibility = 'hidden';
      gsap.to('.case-fade, .case-top > *', { opacity: 0, duration: 0.25 });
      gsap.to('.case-bg', { opacity: 0, duration: 0.45, delay: 0.3 });
      gsap.to(target, { ...flipFrom(cover.getBoundingClientRect(), target.getBoundingClientRect()), duration: 0.75, ease: 'expo.inOut', onComplete: done });
    } else if (motionOK) gsap.to(caseEl.children, { opacity: 0, duration: 0.35, onComplete: done });
    else done();
  };
  requestCloseCase = () => {
    if (pushed) { pushed = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); close(); }
  };
  $('#fab-projects').addEventListener('click', (e) => {
    const link = e.target.closest('.card-link');
    if (!link || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const slug = link.closest('.card').dataset.slug;
    history.pushState({ fab: slug }, '', `#fab/${slug}`); pushed = true;
    open(slug, true);
  });
  $('.case-close', caseEl).addEventListener('click', () => requestCloseCase());
  caseEl.addEventListener('click', (e) => {
    const b = e.target.closest('.jitem');
    if (b) openLightbox('fabrication', +b.dataset.index, b);
    const g = e.target.closest('.gfig-btn');
    if (g) openLightbox('case', +g.dataset.lb, g);
    const nb = e.target.closest('.next-btn');
    if (nb) location.href = `index.html#case/${nb.dataset.next}`;   // the next case study lives on the home page
  });
  window.addEventListener('popstate', () => {
    const m = location.hash.match(/^#fab\/([\w-]+)/);
    if (m && caseOpen !== m[1]) open(m[1], false);
    else if (!m && caseOpen) { pushed = false; close(); }
  });
  const deep = location.hash.match(/^#fab\/([\w-]+)/);   // link straight to a build, e.g. fabrication.html#fab/ramen
  if (deep) open(deep[1], false);
  watchRows();
}

/* =====================================================================
   I. RENDERINGS PAGE
   ===================================================================== */
if (page === 'renderings') {
  let k = 0;
  const tile = (it, cls) => {
    const i = k++;
    return `<button class="jitem ${cls}" type="button" data-index="${i}" data-cursor="Open" style="--arn:${(it.ar[0] / it.ar[1]).toFixed(3)}" aria-label="Enlarge: ${esc(it.title)}">
      ${media({ src: it.src, alt: it.title, label: it.title, ar: it.ar })}</button>`;
  };
  $('#render-sets').innerHTML = RENDER_SETS.map((set) => {
    const items = RENDERINGS.slice(k, k + (set.renders || []).length + (set.sketches || []).length);
    const renders = items.filter((x) => x.kind === 'render'), sketches = items.filter((x) => x.kind === 'sketch');
    return `<section class="render-set" data-reveal>
      <h2 class="set-title">${esc(set.title)}</h2>
      <div class="jrow jrow-renders"${set.rows ? ` data-rows="${set.rows}"` : ''}>${renders.map((it) => tile(it, '')).join('')}</div>
      ${sketches.length ? `<div class="jrow jrow-sketches" aria-label="${esc(set.title)} sketches">${sketches.map((it) => tile(it, 'is-sketch')).join('')}</div>` : ''}
    </section>`;
  }).join('');
  $('#render-sets').addEventListener('click', (e) => {
    const b = e.target.closest('.jitem');
    if (b) openLightbox('renderings', +b.dataset.index, b);
  });

  watchRows();
}

/* =====================================================================
   J. SKETCHES PAGE: scattered pages you can click to enlarge, or tidy into a grid
   ===================================================================== */
if (page === 'sketches') {
  const wrap = $('#sketch-sets');
  wrap.innerHTML = SKETCH_SETS.map((set, si) => `
    <section class="sketch-set" aria-labelledby="set-${si}">
      <h2 class="set-title" id="set-${si}">${esc(set.title)}</h2>
      <div class="sketchbook" data-set="${si}">
        ${SKETCHES.map((s, i) => s.set !== si ? '' : `
          <button class="sketch" type="button" data-index="${i}" data-cursor="Enlarge" aria-label="Enlarge: ${esc(s.title)}">
            ${media({ src: s.src, alt: s.title, label: s.title, ar: s.ar })}
          </button>`).join('')}
      </div>
    </section>`).join('');
  const tidyBtn = $('#tidy-btn');
  const mobile = () => window.innerWidth < 720;
  let tidy = false, z = 10;
  const books = [];

  $$('.sketchbook', wrap).forEach((book) => {
    const cards = $$('.sketch', book);
    const idx = cards.map((c) => +c.dataset.index);
    const state = idx.map(() => ({ r: 0, x: 0, y: 0 }));
    let cardW = 200;

    const place = (el, s, animate, i = 0) => {
      if (hasGSAP) {
        if (animate && motionOK) gsap.to(el, { x: s.x, y: s.y, rotation: s.r, scale: 1, duration: 0.9, ease: 'expo.inOut', delay: i * 0.03 });
        else gsap.set(el, { x: s.x, y: s.y, rotation: s.r, scale: 1 });
      } else el.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg)`;
    };
    const layout = (animate = false) => {
      const W = book.clientWidth, gap = mobile() ? 14 : 24;
      const n = cards.length;
      // fewer, bigger columns for small sets so detailed sheets stay readable
      const cols = mobile() ? 2 : n <= 8 ? (W > 760 ? 3 : 2) : (W > 1050 ? 4 : 3);
      const cw = (W - gap * (cols + 1)) / cols;                       // column width
      const loose = !tidy && !mobile();                                 // playful: slight tilt and wobble
      cardW = Math.floor(loose ? cw * 0.92 : cw);
      cards.forEach((c) => { c.style.width = cardW + 'px'; });
      const heights = cards.map((c) => c.offsetHeight);
      const colH = Array(cols).fill(gap);
      state.forEach((s, i) => {
        const k = idx[i], col = colH.indexOf(Math.min(...colH));
        const r = loose ? SKETCHES[k].r * 0.3 : mobile() ? SKETCHES[k].r * 0.15 : 0;   // tilt in degrees (small)
        const rad = Math.abs(r) * Math.PI / 180;
        const growX = Math.ceil(heights[i] * Math.sin(rad) / 2), growY = Math.ceil(cardW * Math.sin(rad) / 2);   // room a tilted page needs
        const slack = Math.max(0, cw - cardW - growX * 2);
        const dx = loose ? SKETCHES[k].x * slack : 0, dy = loose ? SKETCHES[k].y * 10 : 0;
        s.r = r;
        s.x = gap + col * (cw + gap) + growX + dx;
        s.y = colH[col] + growY + dy;
        colH[col] = s.y + heights[i] + growY + gap;                     // next page in this column starts below, never overlapping
      });
      book.style.height = Math.ceil(Math.max(...colH)) + 'px';
      cards.forEach((c, i) => place(c, state[i], animate, i));
    };

    // Click a page to enlarge it; hovering straightens it.
    cards.forEach((el, i) => {
      const down = false;
      el.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || down || mobile() || !hasGSAP) return;
        gsap.to(el, { rotation: 0, scale: 1.02, duration: motionOK ? 0.5 : 0, ease: 'back.out(2)', overwrite: 'auto' });
      });
      el.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse' || down || mobile() || !hasGSAP) return;
        gsap.to(el, { rotation: state[i].r, scale: 1, duration: motionOK ? 0.6 : 0, ease: 'back.out(2)', overwrite: 'auto' });
      });
      el.addEventListener('click', () => {
        openLightbox('sketches', idx[i], el);
      });
    });

    const scatter = () => {};   // positions come from layout(); pages you dragged return to the table
    books.push({ book, cards, layout, scatter });

    // Pages drop onto the table when you scroll to them
    if (motionOK && hasST) {
      gsap.set(cards, { opacity: 0 });
      ScrollTrigger.create({
        trigger: book, start: 'top 85%', once: true,
        onEnter: () => cards.forEach((c, i) => {
          gsap.fromTo(c, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)', delay: i * 0.06 });
        }),
      });
    }
  });

  tidyBtn.addEventListener('click', () => {
    tidy = !tidy;
    books.forEach((b) => { if (!tidy) b.scatter(); else b.cards.forEach((c) => { c.style.zIndex = ''; }); });
    tidyBtn.textContent = tidy ? 'Scatter again' : 'Tidy up';
    tidyBtn.setAttribute('aria-pressed', String(tidy));
    books.forEach((b) => b.layout(true));
    if (hasST) ScrollTrigger.refresh();
  });
  const relayout = () => { books.forEach((b) => b.layout(false)); if (hasST) ScrollTrigger.refresh(); };
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(relayout, 150); });
  if (document.fonts) document.fonts.ready.then(relayout);
  relayout();
}

/* =====================================================================
   K. SCROLL REVEALS (every page): staggered, transforms + opacity only
   ===================================================================== */
if (motionOK && hasST) {
  const els = $$('[data-reveal]');
  gsap.set(els, { opacity: 0, y: 40 });
  ScrollTrigger.batch(els, {
    start: 'top 90%', once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1, overwrite: true }),
  });
  // Section markers roll in like the objects on the table
  $$('.sec-marker').forEach((m) => gsap.from(m, {
    rotation: -200, x: -60, opacity: 0, duration: 1.1, ease: 'expo.out',
    scrollTrigger: { trigger: m, start: 'top 92%', once: true },
  }));
}

/* =====================================================================
   L. KEYBOARD: Esc closes things, arrows browse, focus stays in overlays
   ===================================================================== */
let keyBuffer = '';
document.addEventListener('keydown', (e) => {
  if (lb && !lb.hidden) {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') lbGo(1);
    else if (e.key === 'ArrowLeft') lbGo(-1);
    else if (e.key === 'Tab') trapFocus(lb, e);
    return;
  }
  if (caseOpen) {
    if (e.key === 'Escape') requestCloseCase();
    else if (e.key === 'Tab') trapFocus(caseEl, e);
    return;
  }
  if (!sheet.hidden) {
    if (e.key === 'Escape') closeSheet();
    else if (e.key === 'Tab') trapFocus(sheet, e);
    return;
  }
  // Easter egg (home page): type "eyk"
  if (Physics && e.key && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
    keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-5);
    if (keyBuffer.endsWith('eyk') || keyBuffer.endsWith('e-y-k')) {
      keyBuffer = '';
      toast('You found the parts drawer.');
      Physics.box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(() => Physics.rain(), reduce ? 0 : 700);
    }
  }
});

})();
