export type DivisionId = 'rehab' | 'new-project'

export interface ServiceItem {
  id: string
  code: string
  division: DivisionId
  divisionLabel: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  specs: { label: string; value: string }[]
  deliverables: string[]
  methodology: string[]
  idealFor: string[]
  badge: string
}

export const HERO_IMAGE = '/images/hero-architecture.webp'

/**
 * Single source of truth for S K Engineering's phone, WhatsApp & Instagram contact links.
 * Update `whatsappNumber` (country code + number, digits only) if needed.
 */
export const CONTACT = {
  whatsappNumber: '919825235443',
  whatsappDisplay: '+91 98252 35443',
  instagramHandle: '@skengineering_official',
  instagramUrl: 'https://www.instagram.com/skengineering_official/',
  siteUrl: 'https://www.skeinfracare.in',
}

export function getCallUrl(): string {
  return `tel:+${CONTACT.whatsappNumber}`
}

export function getWhatsAppUrl(topic?: string, customMessage?: string): string {
  const message =
    customMessage ??
    (topic
      ? `Hello S K Engineering, I would like to enquire about ${topic}.`
      : `Hello S K Engineering, I would like to discuss a structural engineering / waterproofing project.`)
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'rcc-rehab',
    code: 'SR-01',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'RCC Building Repairs & Rehabilitation',
    shortTitle: 'RCC Repairs & Rehab',
    tagline: 'Restoring load capacity, arresting corrosion, extending structural service life.',
    description:
      'Comprehensive structural assessment and engineered restoration for ageing or distressed reinforced concrete structures. From spalling removal and rust passivation to micro-concrete jacketing and polymer-modified mortars, every intervention is tailored to structural demand.',
    image: '/images/service-rcc-rehab.webp',
    imageAlt: 'Reinforced concrete column structural rehabilitation with precision steel rebar fixing',
    specs: [
      { label: 'Focus', value: 'Columns, Beams, Slabs' },
      { label: 'Mortar Class', value: 'Polymer / Micro-Concrete' },
      { label: 'Corrosion Control', value: 'Zinc-Rich Passivation' },
      { label: 'Standard', value: 'IS 15988 / ACI 562' },
    ],
    deliverables: [
      'Hammer sounding, cover meter & crack mapping survey',
      'Delaminated concrete chipping & exposed rebar cleaning',
      'Anti-corrosive coating & bonding agent application',
      'Polymer-modified mortar (PMM) & micro-concrete jacketing',
      'FRP / carbon-wrap strengthening where required',
    ],
    methodology: ['NDT Audit', 'Chip & Clean', 'Passivate Steel', 'Jacket & Cure'],
    idealFor: ['Residential Societies', 'Commercial Towers', 'Industrial Plants', 'Heritage Facades'],
    badge: 'Core Structural',
  },
  {
    id: 'leakage-grouting',
    code: 'SR-02',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Leakage Solutions & Injection Grouting',
    shortTitle: 'Leakage & Grouting',
    tagline: 'Stopping active seepage at the source through high-pressure precision injection.',
    description:
      'Targeted diagnostics and zero-guesswork remediation for stubborn water ingress in basements, retaining walls, sunken slabs, lift pits, and overhead tanks. We deploy PU foam, epoxy resin, and cementitious crystalline injection grouts to permanently seal deep capillary networks and active cracks.',
    image: '/images/service-grouting.webp',
    imageAlt: 'Precision structural expansion joint and metallic injection grouting packer system',
    specs: [
      { label: 'Chemistry', value: 'Hydrophilic PU / Epoxy' },
      { label: 'Application', value: 'High-Pressure Packer' },
      { label: 'Crack Width', value: '0.1mm – Active Seepage' },
      { label: 'Verification', value: '48-Hr Hydro Inspection' },
    ],
    deliverables: [
      'Thermal & moisture source tracing before drilling',
      'Mechanical packer drilling in staggered grid arrays',
      'PU injection for active water cuts & epoxy for structural cracks',
      'Sunken slab, WC/bath & overhead tank waterproofing',
      'Negative-side crystalline slurry sealing',
    ],
    methodology: ['Trace Source', 'Mount Packers', 'Inject Resin', 'Seal & Test'],
    idealFor: ['Basements & Podiums', 'Water Tanks', 'Lift Pits', 'Terrace Cracks'],
    badge: 'Zero Seepage',
  },
  {
    id: 'civil-rebar',
    code: 'SR-03',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Architectural Civil Works and Rebar Fixing',
    shortTitle: 'Civil Works & Rebar Fixing',
    tagline: 'Engineered structural anchoring, retrofitting, and architectural civil precision.',
    description:
      'Seamless integration of structural civil execution with certified chemical rebar anchoring, shear connectors, structural alterations, and architectural finishing works. Built to tight plumb, level, and pull-out load tolerances for commercial fit-outs and structural upgrades.',
    image: '/images/service-civil-works.webp',
    imageAlt: 'Modern architectural concrete columns and clean cantilevered structural framing',
    specs: [
      { label: 'Anchoring', value: 'Chemical Epoxy Rebar' },
      { label: 'Tolerance', value: 'Laser-Aligned Plumb' },
      { label: 'Rebar Grade', value: 'Fe 500D / Fe 550D' },
      { label: 'Testing', value: 'Pull-Out Verification' },
    ],
    deliverables: [
      'Precision hammer drilling & blow-out borehole cleaning',
      'High-bond chemical rebar fixing & dowel anchoring',
      'Cantilever extensions, slab openings & stiffening works',
      'Architectural fair-face repairs & precision plastering',
      'Plinth protection, slope screeds & structural finishing',
    ],
    methodology: ['Mark & Scan', 'Drill & Clean', 'Inject & Anchor', 'Finish & QA'],
    idealFor: ['Extensions & Retrofits', 'Commercial Interiors', 'Podium Slabs', 'Staircases'],
    badge: 'Precision Anchor',
  },
  {
    id: 'exterior-paints',
    code: 'SR-04',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Exterior Paints',
    shortTitle: 'Exterior Paints',
    tagline: 'Breathable, UV-stable architectural armour engineered for harsh climates.',
    description:
      'More than colour — our exterior coating envelopes act as a weatherproof, elastomeric shield resisting monsoon driving rain, carbonation, UV fade, and microbial growth. Paired with crack-bridging putty and alkali-resistant primers for crisp, enduring architectural facades.',
    image: '/images/service-exterior-paint.webp',
    imageAlt: 'Contemporary white and dark blue freshly coated commercial building exterior facade',
    specs: [
      { label: 'System', value: 'Elastomeric / Acrylic' },
      { label: 'Crack Bridge', value: 'Up to 1.5mm Hairline' },
      { label: 'Resistance', value: 'UV, Algae & Carbonation' },
      { label: 'Finish', value: 'Matte / Satin / Textured' },
    ],
    deliverables: [
      'High-pressure facade washing & fungus treatment',
      'Dynamic V-groove crack opening & flexible elastomeric filling',
      'Alkali-resistant exterior penetrating primer coat',
      'Two to three coats of premium anti-carbonation exterior paint',
      'Thermal heat-reflective terrace & parapet options',
    ],
    methodology: ['Wash & Prep', 'Crack Bridge', 'Prime Coat', 'Dual Topcoat'],
    idealFor: ['High-Rise Facades', 'Villas & Bungalows', 'IT Parks', 'Coastal Buildings'],
    badge: 'Facade Shield',
  },
  {
    id: 'waterproofing-systems',
    code: 'NP-01',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'New-Build Waterproofing Systems',
    shortTitle: 'New-Build Waterproofing',
    tagline: 'Monolithic defense engineered into the building envelope from day one.',
    description:
      'Designing and executing end-to-end waterproofing assemblies for new residential, commercial, and infrastructure developments — covering foundations, raft slabs, retaining walls, podium decks, wet areas, swimming pools, and terraces using verified membrane and liquid-applied technologies.',
    image: '/images/service-waterproofing.webp',
    imageAlt: 'Crystal clear water droplets beading off dark blue waterproofed concrete terrace',
    specs: [
      { label: 'Options', value: 'PU / APP / TPO / HDPE' },
      { label: 'Bond Type', value: 'Fully Bonded Monolithic' },
      { label: 'Ponding Test', value: '72-Hr Mandatory QA' },
      { label: 'Coverage', value: 'Foundation to Terrace' },
    ],
    deliverables: [
      'Pre-monsoon & substructure raft/retaining wall membranes',
      'Crystalline admixtures & waterstop integration',
      'Liquid-applied elastomeric PU terrace & podium systems',
      'Swimming pool, STP & overhead tank epoxy/cementitious systems',
      'Protective screed, geotextile separation & slope grading',
    ],
    methodology: ['Detail Design', 'Substrate Prep', 'Membrane Install', '72h Pond Test'],
    idealFor: ['New Developments', 'Podium Gardens', 'Swimming Pools', 'Industrial Roofs'],
    badge: 'Day-One Spec',
  },
  {
    id: 'expansion-joints',
    code: 'NP-02',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'Expansion & Construction Joint Treatment',
    shortTitle: 'Expansion Joint Systems',
    tagline: 'Flexible watertight geometry built to absorb thermal and seismic movement.',
    description:
      'Buildings breathe, expand, and shift. We engineer watertight expansion joint assemblies, construction joint waterstops, and traffic-grade joint sealants that maintain full structural movement capability without tearing, leaking, or spalling joint edges under wheel loads.',
    image: '/images/service-grouting.webp',
    imageAlt: 'Architectural expansion joint system aligned between precision concrete slabs',
    specs: [
      { label: 'Movement', value: '±25% to ±50% Class' },
      { label: 'Profiles', value: 'TPE / Mechanical / PU' },
      { label: 'Traffic Load', value: 'Pedestrian to Heavy Truck' },
      { label: 'Bonding', value: 'Epoxy Adhesive / Clamp' },
    ],
    deliverables: [
      'Joint width profiling, edge nosing rebuild & dust extraction',
      'Compressible backup rod & bond-breaker detailing',
      'Elastomeric PU / polysulphide sealant installation',
      'Over-banding TPE strip systems for high-head water joints',
      'Heavy-duty metallic architectural expansion joint covers',
    ],
    methodology: ['Profile Audit', 'Edge Rebuild', 'Insert Strip', 'Seal & Verify'],
    idealFor: ['Podium Joints', 'Bridge Decks', 'Mall Walkways', 'Parking Ramps'],
    badge: 'Movement Ready',
  },
  {
    id: 'pu-flooring',
    code: 'NP-03',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'PU Car Parking & Industrial Flooring',
    shortTitle: 'PU & Industrial Flooring',
    tagline: 'Seamless, abrasion-proof, tyre-squeal-free traffic & factory surfaces.',
    description:
      'High-build polyurethane and epoxy flooring engineered for multi-level car parks, ramps, warehouses, cleanrooms, and manufacturing bays. Delivers superior chemical resistance, slip-controlled traction, vibrant zoning colours, and razor-sharp reflective lane markings.',
    image: '/images/service-pu-flooring.webp',
    imageAlt: 'Glossy multi-level underground PU car parking deck with vivid azure bays and crisp white lines',
    specs: [
      { label: 'System Build', value: '1.5mm – 5.0mm Multi-Coat' },
      { label: 'Finish', value: 'Anti-Skid / Mirror Gloss' },
      { label: 'Resistance', value: 'Oil, Fuel, UV & Abrasion' },
      { label: 'Detailing', value: 'Coves, Bays & Signage' },
    ],
    deliverables: [
      'Diamond grinding & shot-blasting surface preparation',
      'High-adhesion moisture-tolerant epoxy primer',
      'Elastomeric crack-bridging PU deck membrane build',
      'Quartz broadcast anti-skid ramp & curve treatments',
      'UV-stable topcoat & precision safety/bay line striping',
    ],
    methodology: ['Shot Blast', 'Epoxy Prime', 'PU Broadcast', 'Line & Cure'],
    idealFor: ['Multi-Level Parking', 'Warehouses', 'Auto Showrooms', 'Pharma & Food Plants'],
    badge: 'Heavy Traffic',
  },
  {
    id: 'sports-coatings',
    code: 'NP-04',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'Sports & Protective Coatings',
    shortTitle: 'Sports & Protective Coatings',
    tagline: 'Championship-grade cushioned surfaces and industrial protective barriers.',
    description:
      'All-weather cushioned acrylic and PU athletic surfacing engineered for basketball, tennis, pickleball, badminton, and multi-sport courts — alongside specialised anti-corrosive, chemical-resistant, and cool-roof protective coatings for demanding architectural assets.',
    image: '/images/service-sports-coating.webp',
    imageAlt: 'Top-down aerial view of vibrant azure blue and deep navy sports court with crisp white lines',
    specs: [
      { label: 'Layers', value: '5 to 8 Layer Cushion Sys' },
      { label: 'UV Rating', value: 'Fade-Proof Acrylic / PU' },
      { label: 'Surface Grip', value: 'ITF / Precision Textured' },
      { label: 'Drainage', value: 'All-Weather Ready' },
    ],
    deliverables: [
      'Sub-base slope correction & resurfacer leveling',
      'Shock-absorbing rubber granule / acrylic cushion coats',
      'Textured vivid-pigment multi-sport color coats',
      'Laser-taped crisp court line markings',
      'Chemical, saline & industrial protective steel/concrete coatings',
    ],
    methodology: ['Laser Grade', 'Resurface', 'Cushion Build', 'Color & Stripe'],
    idealFor: ['Residential Clubhouses', 'Schools & Academies', 'Rooftop Courts', 'Industrial Assets'],
    badge: 'All-Weather Pro',
  },
]

export interface BuildingZone {
  id: string
  number: string
  label: string
  elevation: string
  serviceId: string
  hotspot: { x: number; y: number }
  issueBefore: string
  solutionAfter: string
  protectionStack: string[]
  keyMetric: string
}

export const BUILDING_ZONES: BuildingZone[] = [
  {
    id: 'terrace',
    number: '01',
    label: 'Terrace & Roof Deck',
    elevation: 'EL +38.4m',
    serviceId: 'waterproofing-systems',
    hotspot: { x: 52, y: 15 },
    issueBefore: 'Thermal cracking, ponding puddles & top-floor ceiling dampness.',
    solutionAfter: 'Seamless UV-stable PU waterproof membrane + heat-reflective exterior coat.',
    protectionStack: ['Slope Screed', 'Epoxy Primer', 'Elastomeric PU Membrane', 'Solar-Shield Topcoat'],
    keyMetric: '72h Hydro-Test Passed',
  },
  {
    id: 'facade',
    number: '02',
    label: 'Exterior Facade Envelope',
    elevation: 'EL +24.8m',
    serviceId: 'exterior-paints',
    hotspot: { x: 25, y: 39 },
    issueBefore: 'Hairline crazing, driving rain ingress & carbonation discoloration.',
    solutionAfter: 'Crack-bridging elastomeric facade system & anti-fungal weather armour.',
    protectionStack: ['Pressure Wash', 'V-Groove Sealant', 'Alkali Primer', 'Dual Elastomeric Coats'],
    keyMetric: 'Up to 1.5mm Crack Bridge',
  },
  {
    id: 'columns',
    number: '03',
    label: 'RCC Columns & Slab Core',
    elevation: 'EL +15.2m',
    serviceId: 'rcc-rehab',
    hotspot: { x: 56, y: 50 },
    issueBefore: 'Cover concrete spalling, steel rebar rusting & reduced cross-section.',
    solutionAfter: 'Micro-concrete jacketing, zinc passivation & chemical rebar anchoring.',
    protectionStack: ['NDT Audit', 'Zinc-Rich Passivation', 'Epoxy Bond Coat', 'Micro-Concrete Jacket'],
    keyMetric: 'Restored Design Load',
  },
  {
    id: 'podium',
    number: '04',
    label: 'Podium & Sports Deck',
    elevation: 'EL +06.5m',
    serviceId: 'sports-coatings',
    hotspot: { x: 79, y: 64 },
    issueBefore: 'Joint tearing, surface abrasion & slippery wet-weather wear.',
    solutionAfter: 'Watertight TPE expansion joints + cushioned sports or heavy-duty PU finish.',
    protectionStack: ['Joint Edge Rebuild', 'TPE Movement Strip', 'Cushion / Quartz Layer', 'UV Protective Finish'],
    keyMetric: '±50% Joint Movement',
  },
  {
    id: 'basement',
    number: '05',
    label: 'Basement & PU Parking',
    elevation: 'EL -04.2m',
    serviceId: 'pu-flooring',
    hotspot: { x: 46, y: 84 },
    issueBefore: 'Active wall seepage, oil stains, dusting slabs & tyre marks.',
    solutionAfter: 'High-pressure PU injection grouting + seamless multi-coat PU parking deck.',
    protectionStack: ['Hydrophilic PU Grout', 'Shot-Blast Prep', 'Crack-Bridge PU Base', 'Anti-Skid Lane Markings'],
    keyMetric: 'Zero Active Seepage',
  },
]

export interface StackLayer {
  id: string
  index: string
  name: string
  thickness: string
  role: string
  color: string
  accent: string
  border: string
  description: string
}

export const COATING_STACK_LAYERS: StackLayer[] = [
  {
    id: 'topcoat',
    index: 'L-05',
    name: 'UV-Stable Protective Topcoat',
    thickness: '0.15 mm × 2',
    role: 'Weather, UV & Abrasion Shield',
    color: 'linear-gradient(135deg, #00A8FF 0%, #0074D9 100%)',
    accent: '#FFFFFF',
    border: 'rgba(255,255,255,0.65)',
    description:
      'High-solid aliphatic polyurethane or elastomeric acrylic shield locking out UV degradation, staining, chemical spills, and foot or tyre abrasion.',
  },
  {
    id: 'membrane',
    index: 'L-04',
    name: 'Seamless Elastomeric / PU Membrane',
    thickness: '1.8 – 3.0 mm',
    role: 'Primary Water & Movement Barrier',
    color: 'linear-gradient(135deg, #0058B0 0%, #083878 100%)',
    accent: '#38C0FF',
    border: 'rgba(56,192,255,0.65)',
    description:
      'Joint-free flexible membrane capable of spanning dynamic substrate micro-cracks while sustaining continuous ponded water pressure.',
  },
  {
    id: 'primer',
    index: 'L-03',
    name: 'Penetrating Epoxy Bonding Primer',
    thickness: '0.20 mm',
    role: 'Substrate Consolidation & Grip',
    color: 'linear-gradient(135deg, #0E4182 0%, #07224D 100%)',
    accent: '#6DD3FF',
    border: 'rgba(109,211,255,0.45)',
    description:
      'Low-viscosity resin saturating concrete pores to eliminate air pinholes and create extreme chemical pull-off adhesion.',
  },
  {
    id: 'repair',
    index: 'L-02',
    name: 'Polymer Repair Mortar & Rebar Passivation',
    thickness: '10 – 45 mm',
    role: 'Structural Profile & Anti-Corrosion',
    color: 'linear-gradient(135deg, #DCE7F5 0%, #B4C9E4 100%)',
    accent: '#031026',
    border: 'rgba(3,16,38,0.22)',
    description:
      'Shrinkage-compensated micro-concrete or polymer mortar restoring full cover geometry around passivated steel reinforcement.',
  },
  {
    id: 'substrate',
    index: 'L-01',
    name: 'Prepared RCC Structural Substrate',
    thickness: 'CORE SLAB',
    role: 'Mechanically Keyed Load Base',
    color: 'linear-gradient(135deg, #091830 0%, #020A1A 100%)',
    accent: '#0095FF',
    border: 'rgba(0,149,255,0.45)',
    description:
      'Diamond-ground, shot-blasted, or pressure-washed structural concrete verified for moisture content, flatness, and tensile integrity.',
  },
]

export const PROCESS_PHASES = [
  {
    phase: '01',
    code: 'DIAGNOSTICS',
    title: 'Structural Audit & Root-Cause Mapping',
    description:
      'Every durable cure starts with accurate diagnosis. We inspect spalling, crack patterns, expansion joints, moisture paths, and rebar cover to isolate true failure mechanisms — never masking symptoms.',
    deliverable: 'Site Inspection Brief & Zone Map',
  },
  {
    phase: '02',
    code: 'SPECIFICATION',
    title: 'Engineered System & Material Design',
    description:
      'We specify the exact repair chemistry, grout grade, membrane build thickness, or coating stack matched to load class, climate exposure, and project budget with clear technical datasheets.',
    deliverable: 'Custom BOQ & Layer Architecture',
  },
  {
    phase: '03',
    code: 'EXECUTION',
    title: 'Precision Surface Prep & Application',
    description:
      'Executed by trained structural specialists using mechanical grinding, laser alignment, calibrated injection packers, and strict stage-by-stage curing checkpoints.',
    deliverable: 'Stage-Verified Site Execution',
  },
  {
    phase: '04',
    code: 'ASSURANCE',
    title: 'Hydro-Testing & Lifecycle Handover',
    description:
      'Before closeout, critical zones undergo moisture verification, pull-out checks, or ponding tests — delivering clean documentation and long-term performance confidence.',
    deliverable: 'Test Sign-Off & Care Guidelines',
  },
]

export const SHOWCASE_PROJECTS = [
  {
    id: 'p1',
    title: 'High-Rise RCC Column & Rebar Rehabilitation',
    category: 'rehab' as DivisionId,
    tag: 'Structural Rehab',
    location: 'Commercial Tower Core',
    image: '/images/service-rcc-rehab.webp',
    highlight: 'Micro-concrete jacketing & zinc-rich rebar passivation across distressed load-bearing columns.',
  },
  {
    id: 'p2',
    title: 'Mirror-Gloss PU Multi-Level Car Parking Deck',
    category: 'new-project' as DivisionId,
    tag: 'PU Flooring',
    location: 'Basement & Podium Deck',
    image: '/images/service-pu-flooring.webp',
    highlight: 'Multi-coat elastomeric PU system with anti-skid quartz ramps and crisp azure bay markings.',
  },
  {
    id: 'p3',
    title: 'All-Weather Vivid Azure Multi-Sport Court',
    category: 'new-project' as DivisionId,
    tag: 'Sports Coatings',
    location: 'Outdoor Clubhouse Deck',
    image: '/images/service-sports-coating.webp',
    highlight: 'Multi-layer cushioned acrylic playing system finished in signature deep navy, azure & crisp white.',
  },
  {
    id: 'p4',
    title: 'Monolithic Terrace Waterproofing Membrane',
    category: 'new-project' as DivisionId,
    tag: 'Waterproofing',
    location: 'Exposed Roof Terrace',
    image: '/images/service-waterproofing.webp',
    highlight: 'Seamless hydrophobic membrane engineered for ponded water protection and zero-seepage performance.',
  },
  {
    id: 'p5',
    title: 'Precision Injection Grouting & Expansion Joint',
    category: 'rehab' as DivisionId,
    tag: 'Joints & Grouting',
    location: 'Retaining Wall & Podium',
    image: '/images/service-grouting.webp',
    highlight: 'High-pressure packer injection combined with elastomeric movement-grade expansion joint sealing.',
  },
  {
    id: 'p6',
    title: 'Anti-Carbonation Architectural Facade Envelope',
    category: 'rehab' as DivisionId,
    tag: 'Exterior Paints',
    location: 'Contemporary Commercial Facade',
    image: '/images/service-exterior-paint.webp',
    highlight: 'Crack-bridging elastomeric exterior paint finish delivering bright white permanence and UV stability.',
  },
]
