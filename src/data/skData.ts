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
  idealFor: string[]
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
  city: 'Surat, Gujarat',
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
    code: '01',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'RCC Building Repairs & Rehabilitation',
    shortTitle: 'RCC Repairs & Rehab',
    tagline: 'Comprehensive structural strengthening, restoration, and retrofitting of concrete structures.',
    description:
      'Comprehensive structural strengthening, restoration, and retrofitting of concrete structures. Backed by our own steel props, column and slab formwork, and tie-ups with structural consultants and testing laboratories.',
    image: '/images/real-slab-repair.webp',
    imageAlt: 'Real S K Engineering site photo showing RCC slab soffit structural repair and propping',
    specs: [
      { label: 'Focus', value: 'Slabs, Beams & Columns' },
      { label: 'Support Fleet', value: '600+ Steel Props' },
      { label: 'Formwork', value: '7,500+ sq. ft. In-House' },
      { label: 'Backing', value: 'Consultants & Labs' },
    ],
    deliverables: [
      'Delaminated concrete chipping & exposed steel rebar cleaning',
      'Anti-corrosive treatment & structural bonding coat application',
      'Polymer-modified mortar & micro-concrete jacketing restoration',
      'Temporary steel propping, shuttering & structural retrofitting',
    ],
    idealFor: ['Residential Buildings', 'Commercial Towers', 'Industrial Plants'],
  },
  {
    id: 'leakage-grouting',
    code: '02',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Leakage Solutions & Injection Grouting',
    shortTitle: 'Leakage & Grouting',
    tagline: 'Advanced Epoxy, PU (Polyurethane), Polymer, and cementitious injection grouting to seal cracks and arrest water ingress.',
    description:
      'Advanced Epoxy, PU (Polyurethane), Polymer, and cementitious injection grouting to seal cracks and arrest water ingress — executed with our in-house high-pressure injection grouting pumps and 150-bar water-jet cleaning units.',
    image: '/images/service-grouting.webp',
    imageAlt: 'High-pressure injection grouting packers aligned along structural concrete joint',
    specs: [
      { label: 'Grouts', value: 'Epoxy, PU, Polymer, Cementitious' },
      { label: 'Machinery', value: 'High-Pressure Pumps' },
      { label: 'Surface Prep', value: '150-bar Water-Jet' },
      { label: 'Application', value: 'Cracks & Active Seepage' },
    ],
    deliverables: [
      'Epoxy injection grouting for structural crack bonding',
      'PU (Polyurethane) foam grouting to stop active water ingress',
      'Polymer & cementitious grouting for honeycombing & voids',
      'Basement, retaining wall, lift pit & tank leakage sealing',
    ],
    idealFor: ['Basements & Podiums', 'Water Tanks', 'Lift Pits & Slabs'],
  },
  {
    id: 'civil-rebar',
    code: '03',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Architectural Civil Works & Rebar Fixing',
    shortTitle: 'Civil Works & Rebar Fixing',
    tagline: 'Precision structural additions, alterations, and heavy-duty rebar/anchor bolt fixing.',
    description:
      'Precision structural additions, alterations, and heavy-duty rebar/anchor bolt fixing. Executed using our in-house fleet of heavy-duty breakers, cutters, metal detectors, and precision BOSCH & HILTI anchoring systems.',
    image: '/images/real-column-rebar.webp',
    imageAlt: 'Real S K Engineering site photo of exposed structural column reinforcement prepared for rebar fixing and restoration',
    specs: [
      { label: 'Systems', value: 'BOSCH & HILTI' },
      { label: 'Equipment', value: 'Breakers, Cutters & Detectors' },
      { label: 'Scope', value: 'Additions & Alterations' },
      { label: 'Execution', value: 'Precision Anchoring' },
    ],
    deliverables: [
      'Heavy-duty chemical rebar fixing & anchor bolt installation',
      'Structural additions, alterations & strengthening modifications',
      'Concrete scanning with metal detectors before drilling',
      'Architectural civil restoration & fair-face finishing works',
    ],
    idealFor: ['Extensions & Retrofits', 'Commercial Alterations', 'Structural Columns'],
  },
  {
    id: 'exterior-paints',
    code: '04',
    division: 'rehab',
    divisionLabel: 'Structural Rehab & Repairs',
    title: 'Exterior Paints',
    shortTitle: 'Exterior Paints',
    tagline: 'High-durability exterior painting and protective wall coatings.',
    description:
      'High-durability exterior painting and protective wall coatings — applied cleanly using our in-house 150-bar water-jet surface cleaning units, airless spray systems, and 30,000+ sq. ft. of ready-to-deploy scaffolding.',
    image: '/images/service-exterior-paint.webp',
    imageAlt: 'Contemporary commercial building facade with bright white and deep navy exterior coating',
    specs: [
      { label: 'Application', value: 'Airless Spray Systems' },
      { label: 'Cleaning', value: '150-bar Water-Jet' },
      { label: 'Access', value: '30,000+ sq. ft. Scaffolding' },
      { label: 'Finish', value: 'Weatherproof & Protective' },
    ],
    deliverables: [
      'High-pressure 150-bar facade washing & surface preparation',
      'Crack filling & exterior primer coat application',
      'High-durability weatherproof & protective wall coatings',
      'Rapid scaffolding mobilization for multi-story exteriors',
    ],
    idealFor: ['High-Rise Facades', 'Residential Societies', 'Commercial Buildings'],
  },
  {
    id: 'waterproofing-systems',
    code: '05',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'New-Build Waterproofing Systems',
    shortTitle: 'New-Build Waterproofing',
    tagline: 'Complete waterproofing solutions tailored for new residential, commercial, and industrial constructions.',
    description:
      'Complete waterproofing solutions tailored for new residential, commercial, and industrial constructions — protecting foundations, basements, podiums, wet areas, tanks, and terraces right from the construction stage.',
    image: '/images/service-waterproofing.webp',
    imageAlt: 'Water beading cleanly off a freshly sealed waterproofed concrete terrace surface',
    specs: [
      { label: 'Coverage', value: 'Foundation to Terrace' },
      { label: 'Sectors', value: 'Residential, Commercial, Industrial' },
      { label: 'Prep', value: '150-bar Jet & Priming' },
      { label: 'Quality', value: 'PPE & Consultant Backed' },
    ],
    deliverables: [
      'Substructure, basement & retaining wall waterproofing',
      'Podium, wet area, balcony & swimming pool waterproofing',
      'Exposed terrace & industrial roof waterproof systems',
      'Protective screed & long-term moisture barrier detailing',
    ],
    idealFor: ['New Residential Projects', 'Commercial Developments', 'Industrial Buildings'],
  },
  {
    id: 'expansion-joints',
    code: '06',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'Expansion & Construction Joint Treatment',
    shortTitle: 'Expansion Joint Treatment',
    tagline: 'Specialized sealing and treatment for structural movement and construction joints.',
    description:
      'Specialized sealing and treatment for structural movement and construction joints — ensuring flexible, watertight performance across slabs, podiums, bridges, and industrial floors.',
    image: '/images/service-grouting.webp',
    imageAlt: 'Sealed architectural expansion joint between precision concrete slabs',
    specs: [
      { label: 'Joint Types', value: 'Expansion & Construction' },
      { label: 'Performance', value: 'Movement & Watertight' },
      { label: 'Treatment', value: 'Specialized Sealing' },
      { label: 'Zones', value: 'Slabs, Podiums & Walls' },
    ],
    deliverables: [
      'Expansion joint cleaning, edge repair & profile preparation',
      'Backup rod & flexible movement-grade sealant installation',
      'Construction joint waterproofing & grouting integration',
      'Podium, parking deck & retaining wall joint sealing',
    ],
    idealFor: ['Podium Slabs', 'Parking Decks', 'Commercial Complexes'],
  },
  {
    id: 'pu-flooring',
    code: '07',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'PU Car Parking & Industrial Flooring',
    shortTitle: 'PU & Industrial Flooring',
    tagline: 'Seamless, heavy-duty Epoxy and Polyurethane floor finishes designed for high traffic and industrial loads.',
    description:
      'Seamless, heavy-duty Epoxy and Polyurethane floor finishes designed for high traffic and industrial loads — including industrial concrete floor repair, rectification, and high-build surface coating.',
    image: '/images/real-industrial-floor.webp',
    imageAlt: 'Real S K Engineering site photo of industrial concrete floor repair and rectification in a large arched warehouse',
    specs: [
      { label: 'Systems', value: 'Epoxy & Polyurethane (PU)' },
      { label: 'Grade', value: 'Heavy Traffic & Industrial' },
      { label: 'Surface', value: 'Seamless & High-Build' },
      { label: 'Includes', value: 'Concrete Floor Rectification' },
    ],
    deliverables: [
      'Industrial concrete floor repair & level rectification',
      'Seamless Epoxy & PU industrial flooring systems',
      'Heavy-duty PU car parking deck coatings & lane markings',
      'Chemical, abrasion & impact-resistant traffic finishes',
    ],
    idealFor: ['Warehouses & Factories', 'PU Car Parking Decks', 'Industrial Bays'],
  },
  {
    id: 'sports-coatings',
    code: '08',
    division: 'new-project',
    divisionLabel: 'New Project Engineering',
    title: 'Sports & Protective Coatings',
    shortTitle: 'Sports & Protective Coatings',
    tagline: 'High-performance surface coatings for sports courts and specialized industrial environments.',
    description:
      'High-performance surface coatings for sports courts and specialized industrial environments — delivered with airless spray coating equipment for uniform build, grip, and long-term durability.',
    image: '/images/service-sports-coating.webp',
    imageAlt: 'Outdoor multi-sport court finished with vivid azure blue and deep navy protective coating',
    specs: [
      { label: 'Applications', value: 'Sports & Industrial' },
      { label: 'Equipment', value: 'Airless Spray Systems' },
      { label: 'Performance', value: 'High-Wear Protective' },
      { label: 'Finish', value: 'All-Weather Ready' },
    ],
    deliverables: [
      'Outdoor multi-sport court surfacing & crisp line marking',
      'Specialized protective coatings for industrial environments',
      'Uniform multi-coat application using airless spray systems',
      'Weather, UV & wear-resistant surface protection',
    ],
    idealFor: ['Sports Courts', 'Clubhouses & Schools', 'Industrial Environments'],
  },
]

export interface InfrastructureStat {
  value: string
  label: string
}

export const INFRASTRUCTURE_STATS: InfrastructureStat[] = [
  { value: '30,000+', label: 'sq. ft. Scaffolding Stock' },
  { value: '7,500+', label: 'sq. ft. Column & Slab Formwork' },
  { value: '600+', label: 'Steel Props & Wooden Beams' },
  { value: '150-bar', label: 'Industrial Water-Jet Units' },
]

export interface InfrastructureItem {
  number: string
  title: string
  description: string
}

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  {
    number: '01',
    title: 'Specialized Application Machinery',
    description:
      'Equipped with high-pressure Cementitious, Epoxy, and PU injection grouting pumps, airless paint/coating spray systems, and 150-bar industrial water-jet cleaning units.',
  },
  {
    number: '02',
    title: 'Heavy Civil & Anchoring Fleet',
    description:
      'In-house fleet of concrete mixers, needle vibrators, heavy-duty breakers, cutters, metal detectors, and precision rebar/anchoring systems (BOSCH & HILTI).',
  },
  {
    number: '03',
    title: 'Scaffolding & Shuttering Capacity',
    description:
      'Ready-to-deploy in-house stock of 30,000+ sq. ft. of scaffolding, 7,500+ sq. ft. of column and slab formwork, and 600+ steel props and wooden beams for rapid site mobilization.',
  },
  {
    number: '04',
    title: 'Office, Safety & Technical Backing',
    description:
      'Supported by an owned administrative office in Surat (513 sq. ft.), strict PPE safety compliance across all sites, and tie-ups with structural consultants and testing laboratories.',
  },
]

export const PROCESS_PHASES = [
  {
    phase: '01',
    title: 'Site Inspection & Diagnosis',
    description:
      'We examine spalling, exposed reinforcement, cracks, joints, and active seepage paths to isolate true structural causes before recommending any repair.',
    deliverable: 'Inspection Assessment',
  },
  {
    phase: '02',
    title: 'System Selection & Specification',
    description:
      'Matching the right Epoxy, PU, Polymer, or cementitious repair system, waterproofing membrane, or coating build to the site’s load and exposure.',
    deliverable: 'Scope & Material Plan',
  },
  {
    phase: '03',
    title: 'Mobilization & Execution',
    description:
      'Rapid mobilization with our in-house scaffolding, formwork, BOSCH & HILTI anchoring fleet, 150-bar water-jet prep, and strict PPE safety compliance.',
    deliverable: 'Supervised Site Execution',
  },
  {
    phase: '04',
    title: 'Testing & Handover',
    description:
      'Quality verification supported by structural consultants and testing laboratories, ensuring clean finishes and dependable long-term performance.',
    deliverable: 'Verified Project Handover',
  },
]

export const SHOWCASE_PROJECTS = [
  {
    id: 'p1',
    title: 'Industrial Concrete Floor Repair / Rectification',
    category: 'new-project' as DivisionId,
    tag: 'Industrial Flooring',
    location: 'Real Site Photo',
    image: '/images/real-industrial-floor.webp',
    highlight: 'Large-span arched industrial warehouse concrete floor repair, resurfacing, and level rectification.',
  },
  {
    id: 'p2',
    title: 'Structural Slab Repairs & Restoration',
    category: 'rehab' as DivisionId,
    tag: 'RCC Rehabilitation',
    location: 'Real Site Photo',
    image: '/images/real-slab-repair.webp',
    highlight: 'Spalled RCC ceiling slab chipped back with in-house steel props supporting reinforcement restoration.',
  },
  {
    id: 'p3',
    title: 'Column Structural Repair & Rebar Exposure',
    category: 'rehab' as DivisionId,
    tag: 'Civil & Rebar Fixing',
    location: 'Real Site Photo',
    image: '/images/real-column-rebar.webp',
    highlight: 'Reinforced concrete column exposed carefully to inspect corrosion and execute strengthening restoration.',
  },
  {
    id: 'p4',
    title: 'Ceiling & Corridor Concrete Restoration',
    category: 'rehab' as DivisionId,
    tag: 'Structural Rehab',
    location: 'Real Site Photo',
    image: '/images/real-corridor-spalling.webp',
    highlight: 'Overhead corridor slab and beam concrete deterioration opened and prepared for engineered rehabilitation.',
  },
  {
    id: 'p5',
    title: 'New-Build Waterproofing Systems',
    category: 'new-project' as DivisionId,
    tag: 'Waterproofing',
    location: 'Residential & Commercial',
    image: '/images/service-waterproofing.webp',
    highlight: 'Complete waterproofing solutions tailored for new residential, commercial, and industrial constructions.',
  },
  {
    id: 'p6',
    title: 'Sports & Protective Coatings',
    category: 'new-project' as DivisionId,
    tag: 'Sports Coatings',
    location: 'Courts & Industrial',
    image: '/images/service-sports-coating.webp',
    highlight: 'High-performance surface coatings for sports courts and specialized industrial environments.',
  },
]
