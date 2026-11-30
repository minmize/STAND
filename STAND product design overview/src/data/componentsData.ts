export type EditionMode = 'stand' | 'stand-plus';
export type StandAccessoryType = 'clamp' | 'hook';
export type StandKitId = 'base' | 'pro' | 'stand-plus';
export type CameraPresetId = 'iso' | 'four-sides' | 'joints' | 'tripod' | 'folded' | 'reset';

export interface ComponentSpecItem {
  label: string;
  value: string;
}

export interface CameraFocusPreset {
  assembledPos: [number, number, number];
  explodedPos: [number, number, number];
  target: [number, number, number];
  explodedTarget?: [number, number, number];
}

export interface ComponentDefinition {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: string;
  whatItIs: string;
  whyChosen: string;
  specs: ComponentSpecItem[];
  kitAvailability: 'Base Kit' | 'Pro Kit' | 'All Kits' | 'STAND+ Edition';
  cameraFocus: CameraFocusPreset;
}

export const STAND_COMPONENTS: ComponentDefinition[] = [
  {
    id: 'accessory-mount',
    code: 'COMP-01',
    name: 'Modular End Accessory (Phone Clamp / Hanger Hook)',
    shortName: 'Modular End Accessory',
    category: 'END-EFFECTOR MODULE',
    whatItIs:
      'Interchangeable Pro Kit end-effector featuring a spring-tensioned phone clamp and heavy-duty curved hanger hook that dock into either 3-pronged hub or side bar rails.',
    whyChosen:
      'Chosen to replace drawers full of single-use convenience gadgets. Instead of discarding a dedicated phone holder or hook when your needs change, swap one precision end module onto the same durable frame.',
    specs: [
      { label: 'COMPATIBILITY', value: '3-Prong Hub & Side Rail' },
      { label: 'CLAMP SPAN', value: '56 – 96 mm Gripped' },
      { label: 'HOOK RATING', value: 'Heavy Winter Coat Ready' },
    ],
    kitAvailability: 'Pro Kit',
    cameraFocus: {
      assembledPos: [2.6, 4.1, 3.0],
      explodedPos: [2.8, 5.5, 3.5],
      target: [0, 3.35, 0],
      explodedTarget: [0, 4.5, 0],
    },
  },
  {
    id: 'upper-3prong',
    code: 'COMP-02',
    name: 'Upper 3-Pronged Attachment Hub',
    shortName: 'Upper 3-Prong Hub',
    category: 'DUAL-INTERFACE CROWN',
    whatItIs:
      'Symmetrical 3-pronged quick-release receiver capping the upper column, engineered to lock both screwable and slide-able modular accessories.',
    whyChosen:
      'Chosen because three radial prongs distribute rotational torque evenly without slipping, while maintaining identical dual-interface geometry at both ends of The STAND.',
    specs: [
      { label: 'ARCHITECTURE', value: '3-Prong Radial Lock' },
      { label: 'MOUNTING', value: 'Screwable & Slide-able' },
      { label: 'ALLOY GRADE', value: 'Ceramic-White 6061-T6' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [2.4, 3.6, 2.8],
      explodedPos: [2.6, 4.6, 3.2],
      target: [0, 2.85, 0],
      explodedTarget: [0, 3.7, 0],
    },
  },
  {
    id: 'section-4-bar',
    code: 'COMP-03',
    name: 'Extendable Section 4 Bar',
    shortName: 'Section 4 Extension',
    category: 'TELESCOPING SEGMENT',
    whatItIs:
      'Removable fourth extendable structural section with matching 4-sided utility walls that converts The STAND between a compact 3-section profile and an extended 4-section reach.',
    whyChosen:
      'Chosen so users never compromise between pocketable portability and elevated reach—add Section 4 for overhead lighting or filming, or remove it for tight airplane and travel setups.',
    specs: [
      { label: 'CONFIGURATIONS', value: '3- or 4-Section Modular' },
      { label: 'WALL UTILITY', value: '4 Specialized Faces' },
      { label: 'LOCKING', value: 'Positive Detent Collar' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [2.8, 2.7, 3.1],
      explodedPos: [3.1, 3.5, 3.4],
      target: [0, 2.15, 0],
      explodedTarget: [0, 2.65, 0],
    },
  },
  {
    id: 'joint-180',
    code: 'COMP-04',
    name: '180° Full-Range-of-Motion Joint',
    shortName: '180° Articulation Joint',
    category: 'KINEMATIC HINGE',
    whatItIs:
      'Dual-clevis mechanical pivot joint with engraved degree graduations and a knurled high-torque locking wheel enabling continuous 180-degree articulation.',
    whyChosen:
      'Chosen over fragile friction ball-heads that sag under load. The twin-clevis clamp holds awkward off-axis angles securely and lets the entire upper unit fold cleanly inward for compact storage.',
    specs: [
      { label: 'ARTICULATION', value: '0° – 180° Full Sweep' },
      { label: 'FOLDING', value: 'Inward Compact Collapse' },
      { label: 'HARDWARE', value: 'Hardened Steel Axle Pin' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [2.3, 1.9, 2.5],
      explodedPos: [2.7, 2.3, 2.9],
      target: [0, 1.48, 0],
      explodedTarget: [0, 1.78, 0],
    },
  },
  {
    id: 'joint-360',
    code: 'COMP-05',
    name: '360° Lockable Ratchet Rotation Joint',
    shortName: '360° Ratchet Joint',
    category: 'STRESS-TESTED TURRET',
    whatItIs:
      'Continuous 360-degree indexing collar fitted with fine-pitch mechanical lock teeth and a knurled ceramic-white grip ring.',
    whyChosen:
      'Chosen and rigorously stress-tested so every rotational orientation locks without snapping or degrading over time—even when supporting a heavy winter coat or acting as a makeshift wall support.',
    specs: [
      { label: 'ROTATION', value: '360° Positive Indexing' },
      { label: 'VALIDATION', value: 'Cycle & Shear Stress-Tested' },
      { label: 'LOAD PROFILE', value: 'Heavy Coat & Brace Safe' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [2.4, 1.35, 2.5],
      explodedPos: [2.8, 1.6, 2.9],
      target: [0, 1.05, 0],
      explodedTarget: [0, 1.15, 0],
    },
  },
  {
    id: 'alloy-core',
    code: 'COMP-06',
    name: 'Aluminum-Steel Alloy Structural Spine',
    shortName: 'Alloy Structural Spine',
    category: 'INTERNAL CHASSIS',
    whatItIs:
      'Chamfered high-tensile steel internal reinforcement beam housed inside the lightweight anodized aluminum body—fully revealed inside the main bar when split apart.',
    whyChosen:
      'Chosen to fuse effortless everyday portability with structural rigidity: aluminum minimizes travel weight while the internal steel spine resists bending under consistent daily leverage and DIY loads.',
    specs: [
      { label: 'METALLURGY', value: 'Aluminum + Steel Alloy' },
      { label: 'PROFILE', value: 'Ribbed I-Beam Torsion Core' },
      { label: 'DURABILITY', value: 'Corrosion & Flex Resistant' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [3.0, 0.8, 3.0],
      explodedPos: [3.6, 1.0, 3.6],
      target: [0, 0.15, 0],
      explodedTarget: [0, 0.15, 0],
    },
  },
  {
    id: 'bar-face-slide',
    code: 'COMP-07',
    name: 'Side A — Slide-In Attachment Rail',
    shortName: 'Side A: Slide-In Rail',
    category: '4-SIDED BAR UTILITY',
    whatItIs:
      'Front bar wall machined with an integrated dovetail/T-slot slide channel and quick-detent lock groove for instant modular accessories.',
    whyChosen:
      'Chosen for tool-free, rapid accessory swaps—slide in a phone clamp, clothes hanger, or task light in seconds without loosening hardware, ideal when working in tight spaces like airplanes or hotels.',
    specs: [
      { label: 'FACE ORIENTATION', value: 'Front (+Z) Utility Wall' },
      { label: 'PROFILE', value: 'Precision Dovetail Track' },
      { label: 'BEST FOR', value: 'Phone Clamps & Hangers' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [0.3, 0.5, 3.4],
      explodedPos: [0.5, 0.65, 4.1],
      target: [0, 0.15, 0.25],
      explodedTarget: [0, 0.15, 0.95],
    },
  },
  {
    id: 'bar-face-screw',
    code: 'COMP-08',
    name: 'Side B — Threaded Screw Face',
    shortName: 'Side B: Screw Side',
    category: '4-SIDED BAR UTILITY',
    whatItIs:
      'Right bar wall reinforced with countersunk stainless steel threaded bosses along the full segment length for screw-in hardware.',
    whyChosen:
      'Chosen so universal tripod mounts, LED lighting brackets, and DIY fixtures bolt straight onto the bar without stripping softer aluminum threads under repeated torque.',
    specs: [
      { label: 'FACE ORIENTATION', value: 'Right (+X) Utility Wall' },
      { label: 'INSERTS', value: '5x Hardened Steel Bosses' },
      { label: 'BEST FOR', value: 'Lights, Brackets & Gear' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [3.4, 0.5, 0.3],
      explodedPos: [4.1, 0.65, 0.5],
      target: [0.25, 0.15, 0],
      explodedTarget: [0.95, 0.15, 0],
    },
  },
  {
    id: 'bar-face-flat',
    code: 'COMP-09',
    name: 'Side C — Flat Suction-Cup Plate',
    shortName: 'Side C: Flat Side',
    category: '4-SIDED BAR UTILITY',
    whatItIs:
      'Rear bar wall precision-lapped into an uninterrupted mirror-smooth planar landing zone dedicated to suction-cup items and adhesive pads.',
    whyChosen:
      'Chosen because vacuum suction cups instantly lose seal across slots, ribs, or screw holes. Dedicating one uninterrupted flat side guarantees an airtight hold.',
    specs: [
      { label: 'FACE ORIENTATION', value: 'Rear (-Z) Utility Wall' },
      { label: 'SURFACE', value: 'Micro-Lapped Planar Alloy' },
      { label: 'BEST FOR', value: 'Suction Cups & Putty Pads' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [-0.3, 0.5, -3.4],
      explodedPos: [-0.5, 0.65, -4.1],
      target: [0, 0.15, -0.25],
      explodedTarget: [0, 0.15, -0.95],
    },
  },
  {
    id: 'bar-face-nail',
    code: 'COMP-10',
    name: 'Side D — Angled Nail-Capture Side',
    shortName: 'Side D: Nail Side',
    category: '4-SIDED BAR UTILITY',
    whatItIs:
      'Left bar wall engineered with hardened keyhole entry ports and curved internal deflection channels that bend nails laterally upon entry.',
    whyChosen:
      'Chosen because straight nails slip out under lateral pull. By bending each nail cleanly to the side inside a hardened groove, this face creates an exceptionally secure mechanical anchor.',
    specs: [
      { label: 'FACE ORIENTATION', value: 'Left (-X) Utility Wall' },
      { label: 'MECHANISM', value: 'Curved Lateral Deflector' },
      { label: 'BEST FOR', value: 'Timber & Wall Anchoring' },
    ],
    kitAvailability: 'All Kits',
    cameraFocus: {
      assembledPos: [-3.4, 0.5, -0.3],
      explodedPos: [-4.1, 0.65, -0.5],
      target: [-0.25, 0.15, 0],
      explodedTarget: [-0.95, 0.15, 0],
    },
  },
  {
    id: 'lower-3prong',
    code: 'COMP-11',
    name: 'Lower 3-Pronged Universal Base Hub',
    shortName: 'Lower 3-Prong Base',
    category: 'MODULAR BASE RECEIVER',
    whatItIs:
      'Symmetrical 3-pronged lower terminal mirroring the upper hub, joining the vertical alloy spine to the folding tripod base or alternative end modules.',
    whyChosen:
      'Chosen so The STAND remains reversible and infinitely extensible—swap the tripod base for another bracket, wall fixture, or custom-designed segment anytime.',
    specs: [
      { label: 'SYMMETRY', value: 'Matches Upper 3-Prong Hub' },
      { label: 'CONNECTOR', value: 'Screw & Slide Compatible' },
      { label: 'CORE LINK', value: 'Direct Steel Spine Anchor' },
    ],
    kitAvailability: 'Base Kit',
    cameraFocus: {
      assembledPos: [2.4, -0.45, 2.5],
      explodedPos: [2.8, -0.75, 2.9],
      target: [0, -0.95, 0],
      explodedTarget: [0, -1.25, 0],
    },
  },
  {
    id: 'tripod-mounts',
    code: 'COMP-12',
    name: 'Tripod Legs, Suction Cups & Rough-Surface Kit',
    shortName: 'Tripod & Surface Mounts',
    category: 'MULTI-SURFACE SYSTEM',
    whatItIs:
      'Three folding alloy legs fitted with vacuum suction cups for metallic, laminated, and lacquered wood surfaces, paired with double-sided mounting tape and reusable putty pads for painted or rougher walls.',
    whyChosen:
      'Chosen so you are never stranded by surface texture. Smooth surfaces get instant vacuum grip via suction cups, while textured drywall or rough wood get clean, residue-conscious tape and putty.',
    specs: [
      { label: 'SMOOTH SURFACES', value: '3x Vacuum Suction Cups' },
      { label: 'ROUGH SURFACES', value: 'Mounting Tape + Reusable Putty' },
      { label: 'STOWAGE', value: 'Folds Upward Along Spine' },
    ],
    kitAvailability: 'Base Kit',
    cameraFocus: {
      assembledPos: [3.2, -0.4, 3.2],
      explodedPos: [4.2, -0.7, 4.2],
      target: [0, -1.55, 0],
      explodedTarget: [0, -2.05, 0],
    },
  },
];

export const STAND_PLUS_COMPONENTS: ComponentDefinition[] = [
  {
    id: 'mptm-head',
    code: 'PLUS-01',
    name: 'Adaptive MPTM Universal Crown',
    shortName: 'Adaptive MPTM Crown',
    category: 'SHAPE-FORMING TIP',
    whatItIs:
      'Moldable upper MPTM contact interface that wraps directly around irregular phones, studio fixtures, tools, or structural edges while in its liquid state.',
    whyChosen:
      'Chosen to eliminate every mechanical adapter or bracket. The crown becomes the exact custom cradle your object needs, then locks solid on command.',
    specs: [
      { label: 'STATE BEHAVIOR', value: 'Conforms to Any Contour' },
      { label: 'TRANSITION', value: 'Instant Electrical Lock' },
      { label: 'FINISH', value: 'Liquid-Silver to Matte White' },
    ],
    kitAvailability: 'STAND+ Edition',
    cameraFocus: {
      assembledPos: [2.6, 3.2, 2.8],
      explodedPos: [2.8, 4.1, 3.2],
      target: [0, 2.35, 0],
      explodedTarget: [0, 3.15, 0],
    },
  },
  {
    id: 'mptm-body',
    code: 'PLUS-02',
    name: 'MPTM Liquid-Solid Transitional Spine',
    shortName: 'MPTM Transitional Spine',
    category: 'PHASE-SHIFT METAL CORE',
    whatItIs:
      'Continuous spine engineered from Metallic Phase-Transition Material (MPTM) that flows smoothly into any imaginable geometry while liquid and solidifies rigid at the touch of a button.',
    whyChosen:
      'Chosen for innovators and early adopters seeking the pinnacle of adaptability—freeing you from fixed joint angles when solving unconventional mounting challenges.',
    specs: [
      { label: 'MATERIAL', value: 'Liquid-Solid MPTM Alloy' },
      { label: 'FORM FACTOR', value: 'Infinite Freeform Geometry' },
      { label: 'POWER', value: 'Requires Access to Electricity' },
    ],
    kitAvailability: 'STAND+ Edition',
    cameraFocus: {
      assembledPos: [3.4, 1.5, 3.4],
      explodedPos: [3.8, 1.7, 3.8],
      target: [0, 0.75, 0],
      explodedTarget: [0, 0.9, 0],
    },
  },
  {
    id: 'mptm-actuator',
    code: 'PLUS-03',
    name: 'Touch Solidification Control Ring',
    shortName: 'Touch Control Ring',
    category: 'PHASE TRIGGER INTERFACE',
    whatItIs:
      'Flush illuminated capacitive collar seated at the base of the MPTM spine that initiates rapid transition between pliable liquid sculpting and rigid structural lock.',
    whyChosen:
      'Chosen so users can sculpt with both hands, tap once with a thumb, and immediately freeze the exact form in place without external tools or clamps.',
    specs: [
      { label: 'ACTUATION', value: 'Single-Touch Phase Lock' },
      { label: 'FEEDBACK', value: 'Illuminated Halo Indicator' },
      { label: 'RESPONSE', value: 'Sub-Second Lock Trigger' },
    ],
    kitAvailability: 'STAND+ Edition',
    cameraFocus: {
      assembledPos: [2.5, 0.2, 2.5],
      explodedPos: [2.7, 0.0, 2.8],
      target: [0, -0.55, 0],
      explodedTarget: [0, -0.65, 0],
    },
  },
  {
    id: 'mptm-dock',
    code: 'PLUS-04',
    name: 'Electric Phase-Control Power Base',
    shortName: 'Electric Power Base',
    category: 'POWER & ANCHOR DOCK',
    whatItIs:
      'Weighted machined-white induction dock with braided power conduit delivering regulated electrical current required to drive MPTM liquid-solid phase transitions.',
    whyChosen:
      'Chosen to supply reliable electrical energy for on-demand phase shifts while anchoring tall sculpted cantilevers cleanly onto desks, studio benches, or workshops.',
    specs: [
      { label: 'REQUIREMENT', value: 'Continuous Electric Supply' },
      { label: 'CHASSIS', value: 'Weighted Ceramic-White Alloy' },
      { label: 'COUPLING', value: 'Magnetic Induction Seat' },
    ],
    kitAvailability: 'STAND+ Edition',
    cameraFocus: {
      assembledPos: [3.0, -0.4, 3.0],
      explodedPos: [3.4, -0.8, 3.4],
      target: [0, -1.25, 0],
      explodedTarget: [0, -1.75, 0],
    },
  },
];

export interface EngineeringPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  actionLabel: string;
  targetPreset: CameraPresetId;
  targetComponentId: string;
  targetFold?: number;
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'alloy',
    code: 'ENG-01',
    title: 'Lightweight Yet Tough Construction',
    subtitle: 'Aluminum & Steel Alloy Core',
    description:
      'Crafted from a high-quality aluminum and steel alloy, The STAND stays light enough to carry everywhere in a coat pocket or backpack while remaining tough enough to withstand consistent everyday stress.',
    metricLabel: 'CHASSIS DUALITY',
    metricValue: '6061-T6 + Steel Spine',
    actionLabel: 'Inspect Alloy Core in 3D',
    targetPreset: 'iso',
    targetComponentId: 'alloy-core',
  },
  {
    id: 'kinematics',
    code: 'ENG-02',
    title: '360° Lockable Rotation & 180° Motion',
    subtitle: '3- or 4-Section Extendable Reach',
    description:
      'Combines a 3- or 4-section extendable architecture with continuous 360-degree rotating lockable orientations and a 180-degree full-range-of-motion joint to unlock virtually infinite positioning.',
    metricLabel: 'MOTION ENVELOPE',
    metricValue: '360° Yaw × 180° Pitch',
    actionLabel: 'Inspect Dual Joints in 3D',
    targetPreset: 'joints',
    targetComponentId: 'joint-180',
  },
  {
    id: 'stress-tested',
    code: 'ENG-03',
    title: 'Rigorously Stress-Tested Joints',
    subtitle: 'Zero-Snap Mechanical Teeth',
    description:
      'Every 360-degree lockable joint is rigorously stress-tested so it will not snap or degrade over time—even when supporting a heavy winter coat or acting as a makeshift wall support.',
    metricLabel: 'RATED ENDURANCE',
    metricValue: 'Positive Ratchet Lock',
    actionLabel: 'Inspect Ratchet Joint in 3D',
    targetPreset: 'joints',
    targetComponentId: 'joint-360',
  },
  {
    id: 'compact',
    code: 'ENG-04',
    title: 'Ultra-Compact Storage',
    subtitle: 'Inward Collapse Geometry',
    description:
      'When the job is done, the upper arm pivots 180° inward and the tripod legs fold cleanly upward against the main column—making the entire unit remarkably compact for effortless storage and travel.',
    metricLabel: 'STOWED PROFILE',
    metricValue: 'Inward Fold-Flat',
    actionLabel: 'Toggle Folded State in 3D',
    targetPreset: 'folded',
    targetComponentId: 'joint-180',
    targetFold: 1,
  },
];

export interface FourSideSpec {
  id: string;
  componentId: string;
  sideLabel: string;
  title: string;
  orientation: string;
  summary: string;
  rationale: string;
  examples: string[];
}

export const FOUR_SIDES_SPEC: FourSideSpec[] = [
  {
    id: 'slide',
    componentId: 'bar-face-slide',
    sideLabel: 'SIDE A',
    title: 'Slide-In Attachment Side',
    orientation: 'FRONT WALL (+Z)',
    summary: 'Integrated dovetail rail engineered for rapid, tool-free modular swaps.',
    rationale:
      'Slide phone holders, clothes hangers, and quick-release clips directly along the bar length and lock into position in seconds.',
    examples: ['Phone holders', 'Coat & bag hangers', 'Clip-on task lights'],
  },
  {
    id: 'screw',
    componentId: 'bar-face-screw',
    sideLabel: 'SIDE B',
    title: 'Screw Side',
    orientation: 'RIGHT WALL (+X)',
    summary: 'Reinforced countersunk threaded bosses for standard screw-in hardware.',
    rationale:
      'Steel-sleeved threaded ports accept cameras, studio brackets, clamps, and DIY fasteners cleanly without wearing down the aluminum shell.',
    examples: ['Threaded brackets', 'Studio LED mounts', 'DIY hardware fixtures'],
  },
  {
    id: 'flat',
    componentId: 'bar-face-flat',
    sideLabel: 'SIDE C',
    title: 'Flat Suction-Cup Side',
    orientation: 'REAR WALL (-Z)',
    summary: 'Micro-lapped uninterrupted planar surface built specifically for suction-cup items.',
    rationale:
      'Because suction seals break across slots or screw holes, dedicating a completely smooth flat face ensures long-hold vacuum adhesion.',
    examples: ['Suction-cup mounts', 'Double-sided tape', 'Reusable putty pads'],
  },
  {
    id: 'nail',
    componentId: 'bar-face-nail',
    sideLabel: 'SIDE D',
    title: 'Angled Nail-Capture Side',
    orientation: 'LEFT WALL (-X)',
    summary: 'Recessed entry slots with curved internal guides that bend nails sideways.',
    rationale:
      'Bending a nail cleanly to the side inside a hardened deflection channel locks the fastener mechanically against pull-out forces for an exceptionally secure hold.',
    examples: ['Timber wall anchor', 'Makeshift wall brace', 'Heavy garage hanging'],
  },
];

export interface ScenarioSpec {
  id: 'diy' | 'mobile' | 'creators';
  tabLabel: string;
  audience: string;
  headline: string;
  summary: string;
  useCases: { title: string; detail: string }[];
  recommendedConfig: string;
}

export const SCENARIOS: ScenarioSpec[] = [
  {
    id: 'diy',
    tabLabel: 'DIY & HOME USERS',
    audience: 'HOME PROJECTS & EVERYDAY LIFE HACKS',
    headline: 'An Extra Pair of Hands That Holds Firm Under Real Load',
    summary:
      'Delivers the heavy-duty durability and varied mounting options needed for home repairs, awkward assembly angles, and everyday household hacks.',
    useCases: [
      {
        title: 'Bed-Frame & Furniture Propping',
        detail:
          'Lock the 360° ratchet and 180° clevis joint to prop up a bed frame or cabinet panel hands-free while you drive screws in.',
      },
      {
        title: 'Makeshift Wall Support & Heavy Coat Hanger',
        detail:
          'Stress-tested joints hold heavy winter coats or brace awkward objects without snapping or drifting out of position.',
      },
      {
        title: 'Stick to Painted, Rough, or Timber Surfaces',
        detail:
          'Deploy the included double-sided mounting tape and reusable putty on painted drywall, or drive a nail through Side D to bend and lock securely.',
      },
    ],
    recommendedConfig: 'Base Kit or Pro Kit · 4-Section Extended + Nail / Screw Sides',
  },
  {
    id: 'mobile',
    tabLabel: 'MOBILE PROFESSIONALS',
    audience: 'AIRPLANES, HOTELS & TIGHT SPACES',
    headline: 'Folds Compact Into Any Bag. Mounts Anywhere You Land.',
    summary:
      'Offers ultra-compact inward-folding storage, effortless portability, and instant mountability across tight spaces like airplane tray tables and hotel desks.',
    useCases: [
      {
        title: 'In-Flight Hands-Free Phone Stand',
        detail:
          'Slide the phone clamp onto Side A, fold the 180° joint to eye level, and anchor cleanly to slick laminated tray tables with vacuum suction cups.',
      },
      {
        title: 'Hotel Closet & Wardrobe Utility',
        detail:
          'Snap on the modular hanger hook via the 3-pronged crown to hang damp jackets, lanyards, or steamed dress shirts where closets fall short.',
      },
      {
        title: 'Zero-Clutter Carry-On Footprint',
        detail:
          'Strip down to 3 sections and fold the legs and upper bar inward to pack a complete mechanical assistant in minimal luggage volume.',
      },
    ],
    recommendedConfig: 'Pro Kit · 3-Section Compact + Suction Cups & Slide-In Clamp',
  },
  {
    id: 'creators',
    tabLabel: 'CONTENT CREATORS',
    audience: 'FILMING, LIGHTING & OVERHEAD RIGS',
    headline: 'Rock-Solid 360° Lockable Stability From Any Surface',
    summary:
      'Provides repeatable, vibration-resistant positioning for studio lighting, overhead product shots, and multi-angle mobile filming setups.',
    useCases: [
      {
        title: 'Overhead Key Light & Softbox Hold',
        detail:
          'Thread studio lights directly into Side B steel screw ports or the upper 3-pronged hub for rigid overhead positioning.',
      },
      {
        title: 'Glass, Metal & Lacquered Studio Anchoring',
        detail:
          'Tripod suction cups grip metallic shelves, studio glass, and lacquered wood effortlessly while the 360° turret dials in exact framing.',
      },
      {
        title: 'Bespoke Rig Geometry with STAND+',
        detail:
          'Upgrade to MPTM liquid-solid metal when filming around complex props—sculpt the exact gooseneck path and solidify at the touch of a button.',
      },
    ],
    recommendedConfig: 'Pro Kit or STAND+ · 4-Section + Screw Side & Phone Clamp',
  },
];

export interface KitSpec {
  id: StandKitId;
  code: string;
  name: string;
  price: string;
  msrpLabel: string;
  badge?: string;
  tagline: string;
  includes: string[];
  surfaceNote: string;
  ctaLabel: string;
  editionTarget: EditionMode;
}

export const PRODUCT_KITS: KitSpec[] = [
  {
    id: 'base',
    code: 'KIT-01',
    name: 'Base Kit',
    price: '$39.99',
    msrpLabel: 'MSRP',
    tagline: 'Essential modular support built to outlast single-use gadgets.',
    includes: [
      'Folding The STAND (Aluminum & Steel Alloy, 4-Sided Bar)',
      'Dual 3-Pronged Universal Base & Crown System',
      'Initial Supply of Double-Sided Mounting Tape',
      'Reusable Mounting Putty for Painted & Rough Surfaces',
    ],
    surfaceNote: 'Ready for painted walls, timber, and standard desk setups.',
    ctaLabel: 'Select Base Kit',
    editionTarget: 'stand',
  },
  {
    id: 'pro',
    code: 'KIT-02',
    name: 'Pro Kit',
    price: '$59.99',
    msrpLabel: 'MSRP',
    badge: 'MOST VERSATILE',
    tagline: 'The complete modular ecosystem for home, travel, and creators.',
    includes: [
      'Everything Included in the Base Kit',
      'Full Suite of Modular End Systems (3-Prong & Slide-In)',
      '3x Silicone Vacuum Suction Cups (Metal, Laminate & Lacquered Wood)',
      'Heavy-Duty Hanger Hooks & Articulated Phone Clamps',
    ],
    surfaceNote: 'Unlocks every surface and every side of the 4-sided bar.',
    ctaLabel: 'Select Pro Kit',
    editionTarget: 'stand',
  },
  {
    id: 'stand-plus',
    code: 'KIT-03',
    name: 'STAND+',
    price: '$149.99',
    msrpLabel: 'MSRP',
    badge: 'MPTM EDITION',
    tagline: 'Pinnacle liquid-solid transitional MPTM metal edition.',
    includes: [
      'Liquid-Solid State Transitional MPTM Metal Body',
      'One-Touch Illuminated Phase Solidification Ring',
      'Adaptive Conforming MPTM Universal Crown',
      'Electric Induction Power Base (Requires Electricity)',
    ],
    surfaceNote: 'Shape into any imaginable form while liquid; lock solid on command.',
    ctaLabel: 'Select STAND+',
    editionTarget: 'stand-plus',
  },
];
