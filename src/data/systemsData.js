import dustDark from '../assets/renders/dust-system-dark.jpg';
import dustIso from '../assets/renders/dust-system-iso.png';
import dustAngle from '../assets/renders/dust-system-angle.png';
import dustFront from '../assets/renders/dust-system-front.png';
import dustSide from '../assets/renders/dust-system-side.png';
import dustTop from '../assets/renders/dust-system-top.png';
import dustRing from '../assets/renders/dust-ring-closeup.png';
import dustExploded from '../assets/renders/dust-system-exploded.png';

import ofpnDark from '../assets/renders/ofpn-sentry-dark.jpg';
import ofpnIso from '../assets/renders/ofpn-iso.png';
import ofpnIsoWide from '../assets/renders/ofpn-iso-wide.png';
import ofpnFront from '../assets/renders/ofpn-front.png';
import ofpnTop from '../assets/renders/ofpn-top.png';
import ofpnHead from '../assets/renders/ofpn-head-closeup.png';
import ofpnExploded from '../assets/renders/ofpn-exploded.png';

export const RENDERS = {
  dust: {
    dark: dustDark,
    iso: dustIso,
    angle: dustAngle,
    front: dustFront,
    side: dustSide,
    top: dustTop,
    ring: dustRing,
    exploded: dustExploded,
  },
  ofpn: {
    dark: ofpnDark,
    iso: ofpnIso,
    isoWide: ofpnIsoWide,
    front: ofpnFront,
    top: ofpnTop,
    head: ofpnHead,
    exploded: ofpnExploded,
  },
};

export const DOCTRINE_STEPS = [
  {
    index: '01',
    key: 'SENSE',
    title: 'Continuous Environmental Perception',
    summary:
      'Systems engineered for dust-choked industrial sites and contested terrain begin with uninterrupted local perception at the edge.',
    industrial:
      'Senses airborne particulate density and real-time wind direction directly alongside the material discharge point.',
    defence:
      'Ground sentries detect potential threats continuously using directional sound capture and optical/thermal cameras.',
  },
  {
    index: '02',
    key: 'THINK',
    title: 'Localized Spatial Reasoning',
    summary:
      'Raw sensor streams resolve into directional vectors and shared situational context—built for resilience where external infrastructure fails.',
    industrial:
      'Computes the active dust plume trajectory in real time so mist projection tracks drift rather than soaking upwind ground.',
    defence:
      'Correlates ground sentry bearings with an overhead drone overlay to build a unified threat picture across the post.',
  },
  {
    index: '03',
    key: 'ACT',
    title: 'Bounded, Purpose-Built Response',
    summary:
      'Physical actuation is strictly scoped to the mission domain—and never crosses human decision authority.',
    industrial:
      'Turns a motorized mist ring autonomously to spray only where the dust plume is heading across crushers, quarries, sites, and roads.',
    defence:
      'Places every threat onto every soldier’s helmet HUD. A soldier makes every decision; the system never acts on its own.',
  },
];

export const DUST_SCROLL_STAGES = [
  {
    id: 'overview',
    step: '01 / SYSTEM ARCHITECTURE',
    title: 'Sensing Mast & Suppression Collar',
    description:
      'A standalone environmental sensing mast pairs with a discharge-mounted rotary mist ring. Rather than flooding an entire perimeter indiscriminately, the system aligns suppression directly with airborne drift.',
    image: dustIso,
    caption: 'Complete assembly: environmental sensing mast and motorized suppression ring.',
    highlights: [
      'Real-time local dust and wind monitoring',
      'Collar-mounted around material transfer points',
      'Currently in active development',
    ],
  },
  {
    id: 'exploded',
    step: '02 / EXPLODED SUBSYSTEMS',
    title: 'Modular By Function',
    description:
      'Every element separates cleanly by operational role—environmental sensing, field computation, rotary actuation, and directional mist delivery—for straightforward field servicing in abrasive conditions.',
    image: dustExploded,
    caption: 'Exploded functional breakdown: click any callout pin to inspect subsystem role.',
    highlights: [
      'Interactive callout pins describe components strictly by function',
      'Isolated sensing housing shields against direct spray',
      'Separable mist manifold for rapid site maintenance',
    ],
  },
  {
    id: 'ring',
    step: '03 / DIRECTIONAL ACTUATION',
    title: 'Motorized Mist Ring Drive',
    description:
      'When wind shifts across a crusher or open quarry, the rotary drive turns the misting ring smoothly toward the computed plume heading—concentrating fine water mist solely into escaping dust.',
    image: dustRing,
    caption: 'Close-up of the rotary drive unit, geared ring track, and directional misting nozzles.',
    highlights: [
      '360° rotational envelope (Design Target)',
      'Sprays only into the active downwind dust plume',
      'Avoids wasting water on clean upwind zones',
    ],
  },
  {
    id: 'top',
    step: '04 / OMNI-SECTOR COVERAGE',
    title: 'Full-Perimeter Plume Tracking',
    description:
      'From overhead plan geometry, the ring clears the central discharge chute while positioning nozzles around the full perimeter—ready to track shifting winds from any direction.',
    image: dustTop,
    caption: 'Top-down orthographic plan: chute clearance, sensing mast placement, and 360° ring path (Design Target).',
    highlights: [
      'Adapts continuously as site winds shift',
      'Designed for crushers, quarries, construction sites & roads',
      'Credibility-first development milestone',
    ],
  },
];

export const DUST_EXPLODED_PINS = [
  {
    id: 'wind',
    x: 18,
    y: 27,
    code: 'FN-01A',
    title: 'Wind Direction Sensing Arm',
    functionText: 'Captures live wind heading at the emission zone to determine where airborne dust will travel.',
  },
  {
    id: 'dust-sensor',
    x: 18,
    y: 38,
    code: 'FN-01B',
    title: 'Particulate Sensing Housing',
    functionText: 'Draws ambient air through a louvered weather shield to measure local dust presence in real time.',
  },
  {
    id: 'controller',
    x: 11,
    y: 65,
    code: 'FN-02',
    title: 'Field Control Enclosure',
    functionText: 'Combines dust and wind signals into a target plume heading and commands ring rotation.',
  },
  {
    id: 'chute',
    x: 63,
    y: 19,
    code: 'FN-03A',
    title: 'Discharge Mounting Interface',
    functionText: 'Anchors the suppression assembly directly around crusher chutes, hoppers, or transfer collars.',
  },
  {
    id: 'drive',
    x: 78,
    y: 42,
    code: 'FN-03B',
    title: 'Rotary Drive Assembly',
    functionText: 'Drives the geared ring smoothly to align mist nozzles with the active downwind dust plume.',
  },
  {
    id: 'nozzles',
    x: 60,
    y: 60,
    code: 'FN-04',
    title: 'Directional Mist Ring Manifold',
    functionText: 'Projects fine water mist along the targeted plume vector—spraying only where dust is heading.',
  },
];

export const DUST_TURNTABLE_ANGLES = [
  { id: 'iso', label: '3/4 Overview', image: dustIso, note: 'System overview with sensing mast and suppression ring.' },
  { id: 'angle', label: '3/4 Close', image: dustAngle, note: 'Three-quarter perspective showing mast-to-ring spatial offset.' },
  { id: 'front', label: 'Front Elevation', image: dustFront, note: 'Front architectural elevation of sensing pole and chute collar.' },
  { id: 'side', label: 'Side Aligned', image: dustSide, note: 'Side elevation illustrating relative height of sensor head and nozzles.' },
  { id: 'top', label: 'Top Plan', image: dustTop, note: 'Overhead orthographic layout of 360° ring path (Design Target).' },
  { id: 'ring', label: 'Ring Detail', image: dustRing, note: 'Motorized drive unit and multi-nozzle misting manifold.' },
  { id: 'exploded', label: 'Exploded', image: dustExploded, note: 'Exploded subsystem architecture grouped strictly by function.' },
];

export const DUST_ENVIRONMENTS = [
  {
    code: 'ENV-01',
    title: 'Crushers',
    detail: 'Positioned around primary and secondary discharge points where material impact generates dense fugitive dust.',
  },
  {
    code: 'ENV-02',
    title: 'Quarries',
    detail: 'Addresses open-pit transfer zones where shifting crosswinds scatter plumes away from fixed sprinkler lines.',
  },
  {
    code: 'ENV-03',
    title: 'Construction Sites',
    detail: 'Tracks changing wind corridors across active excavation, demolition, and bulk material handling zones.',
  },
  {
    code: 'ENV-04',
    title: 'Roads & Haul Routes',
    detail: 'Suppresses airborne particulate clouds along unpaved site corridors without over-wetting upwind surfaces.',
  },
];

export const OFPN_SCROLL_STAGES = [
  {
    id: 'sentry',
    step: '01 / GROUND SENTRIES',
    title: 'Acoustic & Camera Threat Detection',
    description:
      'Forward ground sentries monitor terrain continuously using directional sound capture paired with an optical-thermal camera head—establishing early awareness without exposing personnel.',
    image: ofpnIso,
    caption: 'OFPN ground sentry: acoustic detection ring, pan-tilt camera head, solar panel, and base enclosure.',
    callouts: [
      'Detects threats by sound and camera',
      'Solar-assisted off-grid field power',
      'Guy-wired tripod mast for uneven terrain',
    ],
  },
  {
    id: 'exploded',
    step: '02 / FUNCTIONAL ARCHITECTURE',
    title: 'Exploded Sentry Subsystems',
    description:
      'Every sentry separates environmental perception, energy harvesting, and local data relay into discrete functional assemblies. Inspect the exploded CAD plate to review each subsystem by role.',
    image: ofpnExploded,
    caption: 'Exploded OFPN sentry: click any functional pin to inspect subsystem role.',
    callouts: [
      'Components described strictly by operational function',
      'Modular mast and power unit for field transport',
      'Zero autonomous engagement capability',
    ],
  },
  {
    id: 'head',
    step: '03 / SENSOR HEAD & OVERLAY',
    title: 'Ground Bearings Meet Drone Overlay',
    description:
      'Elevated sensor heads confirm acoustic cues visually, while an overhead drone overlay correlates ground sentry detections against top-down terrain geometry.',
    image: ofpnHead,
    caption: 'Close-up of the optical-thermal sensor head and upper acoustic detection array.',
    callouts: [
      'Sound cues cue visual inspection along the bearing',
      'Drone overlay resolves terrain masking and blind spots',
      'All detections remain advisory situational data',
    ],
  },
  {
    id: 'hud',
    step: '04 / HELMET HUD & COMMAND',
    title: 'Every Threat on Every Soldier’s Display',
    description:
      'Fused detections from ground sentries and the drone overlay stream directly to a soldier helmet HUD—putting every threat on every soldier’s display while preserving 100% human authority.',
    image: ofpnTop,
    caption: 'Top-down sentry footprint: 3-point guy stabilization and omnidirectional acoustic coverage (Design Target).',
    callouts: [
      'Shared threat picture across every visor in the post',
      'A soldier makes every decision',
      'The system never acts on its own',
    ],
  },
];

export const OFPN_EXPLODED_PINS = [
  {
    id: 'sensor-head',
    x: 52,
    y: 12,
    code: 'FN-S1',
    title: 'Optical & Thermal Camera Head',
    functionText: 'Provides directional visual and thermal observation to verify acoustic detections across day and low-light conditions.',
  },
  {
    id: 'acoustic-array',
    x: 53,
    y: 27,
    code: 'FN-S2',
    title: 'Directional Acoustic Array',
    functionText: 'Listens continuously across the perimeter to detect and localize threat sound signatures by bearing.',
  },
  {
    id: 'solar',
    x: 50,
    y: 55,
    code: 'FN-S3',
    title: 'Field Solar Power Panel',
    functionText: 'Supplements stored energy to keep forward sentries operating without frequent resupply.',
  },
  {
    id: 'base-unit',
    x: 53,
    y: 80,
    code: 'FN-S4',
    title: 'Field Processing & Relay Enclosure',
    functionText: 'Processes local sound and camera detections and relays threat markers to the drone overlay and soldier HUDs.',
  },
];

export const OFPN_TURNTABLE_ANGLES = [
  { id: 'iso', label: '3/4 Sentry', image: ofpnIso, note: 'Standard three-quarter deployment stance with guy wires.' },
  { id: 'isoWide', label: '3/4 Wide', image: ofpnIsoWide, note: 'Wide stance showing tripod and stabilization footprint.' },
  { id: 'front', label: 'Front', image: ofpnFront, note: 'Front elevation of solar array, acoustic arms, and camera head.' },
  { id: 'head', label: 'Sensor Head', image: ofpnHead, note: 'Close-up of optical-thermal gimbal and acoustic spheres.' },
  { id: 'top', label: 'Top Plan', image: ofpnTop, note: 'Overhead symmetry of tripod legs, guy lines, and acoustic arms.' },
  { id: 'exploded', label: 'Exploded', image: ofpnExploded, note: 'Exploded functional breakdown of the sentry architecture.' },
];

export const ROADMAP_ITEMS = [
  {
    phase: 'WHAT WE DO',
    status: 'CORE MANDATE',
    accent: 'text-onyx-100',
    title: 'Autonomous Systems for Hostile Environments',
    body: 'Onyx Special Projects builds rugged hardware and perception software for environments where dust, weather, terrain, and human risk make conventional automation fail.',
  },
  {
    phase: 'WHAT WE MAKE',
    status: 'IN DEVELOPMENT',
    accent: 'text-signal-orange',
    title: 'Autonomous Dust Suppression System',
    body: 'Currently in active development. Senses dust and wind in real time and rotates a directional mist ring to spray only where the dust plume is heading—engineered for crushers, quarries, construction sites, and roads.',
  },
  {
    phase: 'WHAT WE WILL MAKE',
    status: 'DEFENCE CONCEPT',
    accent: 'text-[#9BA882]',
    title: 'OFPN — Onyx Forward Post Network',
    body: 'A forward-looking defence concept uniting acoustic-and-camera ground sentries, a drone overlay, and a helmet HUD that puts every threat on every soldier’s display. Every decision belongs strictly to the soldier.',
  },
];
