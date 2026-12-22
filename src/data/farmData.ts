export interface Founder {
  id: string
  name: string
  alsoKnownAs?: string
  role: string
  shortBio: string
  focusAreas: string[]
  image: string
  imageAlt: string
  quote: string
}

export interface FarmDivision {
  id: string
  number: string
  name: string
  subtitle: string
  category: 'livestock' | 'crops' | 'produce' | 'services'
  description: string
  offerings: string[]
  availability: 'Available Year-Round' | 'Seasonal Harvest' | 'By Booking'
  availabilityTone: 'leaf' | 'harvest' | 'forest'
  image: string
  imageAlt: string
  whatsappMessage: string
}

export interface EquipmentItem {
  id: string
  name: string
  category: 'Machinery' | 'Cultivation' | 'Irrigation' | 'Livestock'
  summary: string
  uses: string[]
  status: string
  iconName: 'tractor' | 'layers' | 'droplets' | 'spray' | 'heart'
  image?: string
}

export interface GalleryItem {
  id: string
  title: string
  caption: string
  category: 'Certificates' | 'Awards' | 'Farm Photos'
  image?: string
  alt: string
  placeholderHint?: string
  yearOrTag?: string
  span?: 'wide' | 'tall' | 'normal'
}

export interface ProductService {
  id: string
  category: string
  title: string
  description: string
  items: string[]
  availability: 'Available' | 'Seasonal' | 'Enquire'
  whatsappMessage: string
}

export interface FarmUpdate {
  id: string
  tag: string
  title: string
  detail: string
  status: 'Active' | 'Upcoming' | 'Ongoing'
  window: string
  actionLabel: string
  icon: 'livestock' | 'produce' | 'services'
  whatsappMessage: string
}

export interface SeasonalSnapshotItem {
  id: string
  name: string
  state: string
  tone: 'leaf' | 'beige' | 'cream'
}

export interface JourneyStep {
  phase: string
  title: string
  description: string
}

/**
 * ──────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH — Edit your real REDDY FARM details here
 * ──────────────────────────────────────────────────────────────
 * Swap images inside `public/images/` with real farm photos using
 * the exact filenames below (no code changes needed!).
 */
export const FARM_CONFIG = {
  brandName: 'REDDY FARM',
  tagline: 'Rooted in Tradition. Growing with Technology.',
  altTagline: 'Growing Trust, Naturally.',
  pillars: ['AGRICULTURE', 'LIVESTOCK', 'TECHNOLOGY'],
  // Primary WhatsApp number
  whatsappNumber: '919552645974',
  whatsappDisplay: '+91 95526 45974',
  // Calling numbers
  phoneDisplay: '+91 88578 17474',
  phoneLabel: 'Keshav Khandade (Sadashiv)',
  secondaryPhoneDisplay: '+91 84119 39557',
  secondaryPhoneLabel: 'Balu Khandade (Krishna)',
  email: 'sadashivkhandade1011@gmail.com',
  locationLabel: 'REDDY GOAT FARM, MQ9H+R24',
  locationNote: 'Satala, Maharashtra 413523',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=REDDY+GOAT+FARM,+MQ9H%2BR24,+Satala,+Maharashtra+413523&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=REDDY+GOAT+FARM,+MQ9H%2BR24,+Satala,+Maharashtra+413523',
  socials: {
    // Add your real Instagram & Facebook URLs later when ready
    instagram: '',
    facebook: '',
  },
  isPlaceholderContact: false,
} as const

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${FARM_CONFIG.whatsappNumber}?text=${encoded}`
}

export const CORE_VALUES = [
  {
    title: 'Quality Farming',
    description:
      'Disciplined soil care, crop planning, and field management built around lasting productivity.',
    icon: 'sprout' as const,
  },
  {
    title: 'Healthy Livestock',
    description:
      'Clean housing, balanced nutrition, and attentive daily care supporting strong, healthy goats.',
    icon: 'shield' as const,
  },
  {
    title: 'Fresh Produce',
    description:
      'Naturally grown sugarcane, tomatoes, and seasonal harvests managed with care from field to buyer.',
    icon: 'sun' as const,
  },
  {
    title: 'Modern Practices',
    description:
      'Combining generations of practical wisdom with tractors, drip irrigation, and efficient tools.',
    icon: 'cpu' as const,
  },
]

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: 'Foundation',
    title: 'Rooted in Family Values',
    description:
      'Started with hands-on agricultural commitment and a shared belief in building honest, productive farmland.',
  },
  {
    phase: 'Diversification',
    title: 'Multi-Division Growth',
    description:
      'Expanded beyond a single crop into dedicated goat rearing, sugarcane cultivation, fresh tomatoes, and seasonal crops.',
  },
  {
    phase: 'Modernization',
    title: 'Smarter Tools & Systems',
    description:
      'Adopted modern tractors, land preparation equipment, drip irrigation, and structured livestock management.',
  },
  {
    phase: 'Future Vision',
    title: 'Scaling an Agro Brand',
    description:
      'Building REDDY FARM into a trusted regional agricultural enterprise serving buyers and fellow farmers.',
  },
]

export const FOUNDERS: Founder[] = [
  {
    id: 'founder-1',
    name: 'Sadashiv Khandade',
    alsoKnownAs: 'Known as Keshav Khandade',
    role: 'Co-Founder & Farm Owner',
    shortBio:
      'Leads overall agricultural operations, healthy livestock management, and long-term farm development — bringing steady practical judgment and deep hands-on care to every season.',
    focusAreas: ['Agricultural Operations', 'Livestock Management', 'Farm Development'],
    image: '/images/founder-1.jpg',
    imageAlt: 'Sadashiv Khandade (Keshav Khandade), Co-Founder & Farm Owner of REDDY FARM',
    quote:
      'Strong farms are built quietly — through patient daily work, respect for the soil, and care for every living thing on it.',
  },
  {
    id: 'founder-2',
    name: 'Krishna Khandade',
    alsoKnownAs: 'Known as Balu Khandade',
    role: 'Co-Founder & Farm Owner',
    shortBio:
      'Oversees crop cultivation, field preparation, machinery coordination, and agro operations — turning practical farming experience into dependable, modern execution.',
    focusAreas: ['Crop Cultivation', 'Machinery Management', 'Field Operations'],
    image: '/images/founder-2.jpg',
    imageAlt: 'Krishna Khandade (Balu Khandade), Co-Founder & Farm Owner of REDDY FARM',
    quote:
      'When traditional experience works side by side with modern equipment, agriculture becomes stronger for the next generation.',
  },
]

export const DIVISIONS: FarmDivision[] = [
  {
    id: 'goat-farm',
    number: '01',
    name: 'REDDY GOAT FARM',
    subtitle: 'Livestock Division',
    category: 'livestock',
    description:
      'Focused on healthy goat rearing, structured feeding, clean housing, and attentive animal care. Managed to maintain vitality, hygiene, and consistent quality.',
    offerings: ['Goats for sale', 'Breeding livestock enquiries', 'Livestock care management'],
    availability: 'Available Year-Round',
    availabilityTone: 'leaf',
    image: '/images/goat-farm.jpg',
    imageAlt: 'Healthy goats inside a clean, sunlit ventilated shed at Reddy Goat Farm',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about REDDY GOAT FARM (goat availability and livestock details).',
  },
  {
    id: 'sugarcane-farm',
    number: '02',
    name: 'REDDY SUGARCANE FARM',
    subtitle: 'Crop Cultivation',
    category: 'crops',
    description:
      'Dedicated to disciplined sugarcane cultivation with attentive field preparation, efficient irrigation, balanced nutrition, and timely crop management.',
    offerings: ['Sugarcane produce', 'Planned field management', 'Seasonal cane enquiries'],
    availability: 'Seasonal Harvest',
    availabilityTone: 'harvest',
    image: '/images/sugarcane-field.jpg',
    imageAlt: 'Lush green sugarcane rows with drip irrigation in warm morning sunlight',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about REDDY SUGARCANE FARM (crop availability and seasonal details).',
  },
  {
    id: 'tomato-farm',
    number: '03',
    name: 'REDDY TOMATO FARM',
    subtitle: 'Fresh Produce',
    category: 'produce',
    description:
      'Cultivating fresh, vibrant tomatoes with careful staking, mulched beds, drip irrigation, and crop-health monitoring for clean, quality agricultural produce.',
    offerings: ['Fresh farm tomatoes', 'Bulk harvest enquiries', 'Seasonal produce'],
    availability: 'Seasonal Harvest',
    availabilityTone: 'harvest',
    image: '/images/tomato-farm.jpg',
    imageAlt: 'Fresh ripe red tomatoes growing on healthy staked green vines with drip irrigation',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about fresh tomatoes from REDDY TOMATO FARM.',
  },
  {
    id: 'seasonal-crops',
    number: '04',
    name: 'SEASONAL CROPS',
    subtitle: 'Diversified Agriculture',
    category: 'crops',
    description:
      'Adaptive cultivation of seasonal crops aligned with local weather cycles, soil vitality, and market demand — supporting resilient year-round land use.',
    offerings: ['Rotating seasonal crops', 'Soil-friendly crop planning', 'Local produce enquiries'],
    availability: 'Seasonal Harvest',
    availabilityTone: 'leaf',
    image: '/images/seasonal-crops.jpg',
    imageAlt: 'Neatly laid out seasonal crop beds surrounded by trees at morning light',
    whatsappMessage:
      'Hello REDDY FARM! I would like to know which seasonal crops are currently growing or available.',
  },
  {
    id: 'agro-services',
    number: '05',
    name: 'REDDY AGRO SERVICES',
    subtitle: 'Machinery & Technology',
    category: 'services',
    description:
      'Supporting our own fields and neighbouring farming needs with dependable tractors, rotavator tillage, land preparation tools, and cultivation equipment.',
    offerings: ['Tractor & field prep', 'Rotavator tillage', 'Cultivation support'],
    availability: 'By Booking',
    availabilityTone: 'forest',
    image: '/images/agro-tractor.jpg',
    imageAlt: 'Modern tractor pulling a rotavator across dark fertile farmland at golden hour',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about REDDY AGRO SERVICES (tractor and machinery availability).',
  },
]

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'tractors',
    name: 'Tractors & Field Vehicles',
    category: 'Machinery',
    summary:
      'Reliable agricultural power for ploughing, haulage, heavy tillage, and day-to-day multi-division operations.',
    uses: ['Primary tillage', 'Crop transport', 'Implement hauling'],
    status: 'Core Fleet',
    iconName: 'tractor',
    image: '/images/agro-tractor.jpg',
  },
  {
    id: 'rotavator',
    name: 'Land Preparation & Rotavator',
    category: 'Cultivation',
    summary:
      'Prepares fine, aerated seedbeds quickly while mixing crop residue back into the soil for better structure.',
    uses: ['Seedbed preparation', 'Weed control', 'Soil aeration'],
    status: 'Field Ready',
    iconName: 'layers',
    image: '/images/seasonal-crops.jpg',
  },
  {
    id: 'drip-irrigation',
    name: 'Drip Irrigation Systems',
    category: 'Irrigation',
    summary:
      'Precision root-zone watering across sugarcane and tomato rows to conserve water and promote uniform crop growth.',
    uses: ['Water conservation', 'Uniform moisture', 'Fertigation ready'],
    status: 'Active System',
    iconName: 'droplets',
    image: '/images/drip-irrigation.jpg',
  },
  {
    id: 'sprayers',
    name: 'Precision Sprayers',
    category: 'Cultivation',
    summary:
      'Even, controlled application tools supporting timely crop protection and foliar nutrition across growing plots.',
    uses: ['Targeted spraying', 'Foliar nutrition', 'Crop hygiene'],
    status: 'Field Ready',
    iconName: 'spray',
    image: '/images/tomato-farm.jpg',
  },
  {
    id: 'livestock-systems',
    name: 'Modern Livestock Management',
    category: 'Livestock',
    summary:
      'Elevated, ventilated goat housing with organized feeders and clean watering routines designed for animal health.',
    uses: ['Clean slatted housing', 'Balanced feeding', 'Routine monitoring'],
    status: 'Daily Care',
    iconName: 'heart',
    image: '/images/goat-farm.jpg',
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-award-1',
    title: 'ADM Agro Honour Award',
    caption:
      'Presented to Sadashiv Narsing Khandade at the Kharif Pre-Sowing Workshop 2024 (ADM Agro Industries, Latur) for sustainable agriculture.',
    category: 'Awards',
    image: '/images/award-adm-agro-2024.jpg',
    alt: 'ADM Agro Industries 2024 award plaque presented to Sadashiv Narsing Khandade, Satala, Latur',
    yearOrTag: '2024',
  },
  {
    id: 'g-farm-1',
    title: 'Our Farming Heritage',
    caption:
      'A treasured family moment with our decorated bullock pair — honoring the tradition and hard work that built REDDY FARM.',
    category: 'Farm Photos',
    image: '/images/farm-heritage-memory.jpg',
    alt: 'Family heritage photograph with decorated bullock pair from REDDY FARM history',
    yearOrTag: 'Heritage',
  },
  {
    id: 'g-farm-2',
    title: 'Bullock Festival Memory (2010)',
    caption:
      'A cherished September 2010 family photograph celebrating our decorated bullocks — a reminder of the roots behind REDDY FARM.',
    category: 'Farm Photos',
    image: '/images/farm-heritage-2010.jpg',
    alt: 'Family photograph with decorated bullock pair dated 6 September 2010',
    yearOrTag: '2010',
  },
  {
    id: 'g-farm-3',
    title: 'Family Pola Celebration',
    caption:
      'Generations coming together with our festively decorated bullocks — keeping family tradition alive at REDDY FARM.',
    category: 'Farm Photos',
    image: '/images/farm-pola-family.jpg',
    alt: 'Family celebrating Pola festival with festively decorated black and white bullocks',
    yearOrTag: 'Tradition',
  },
  {
    id: 'g-farm-4',
    title: 'Watermelon Harvest & Quality Check',
    caption:
      'Checking fresh, ripe red watermelon sweetness straight from a bulk farm harvest load before dispatch.',
    category: 'Farm Photos',
    image: '/images/farm-watermelon-harvest.jpg',
    alt: 'Checking a freshly cut ripe red watermelon in front of a stacked harvest truckload',
    yearOrTag: 'Harvest',
  },
  {
    id: 'g-farm-5',
    title: 'Marigold (Zendu) Cultivation',
    caption:
      'Vibrant orange and yellow marigold rows grown on mulched beds with careful crop management.',
    category: 'Farm Photos',
    image: '/images/farm-marigold-field.jpg',
    alt: 'Expansive marigold flower field cultivated on mulched beds at dawn',
    yearOrTag: 'Seasonal Crop',
  },
  {
    id: 'g-cert-1',
    title: 'Stallfed Goat Farming Certificate',
    caption:
      'Maharashtra Sheli Utpadak Sangh, Osmanabad — Completed training with 80% Theory & 70% Practical (Dec 2015, Ahmedpur).',
    category: 'Certificates',
    image: '/images/cert-goat-farming-2015.jpg',
    alt: 'Stallfed Goat Farming training certificate awarded to Sadashiv Khandade in December 2015',
    yearOrTag: '2015',
  },
  {
    id: 'g-cert-2',
    title: 'Animal Husbandry Entrepreneurship Training',
    caption:
      'Pashupalan Gramin Udyojakta Prashikshan Kendra, Latur (Reg. MH 73/09/F/17768) — Sept 2022. Aadhaar redacted for privacy.',
    category: 'Certificates',
    image: '/images/cert-animal-husbandry-2022.jpg',
    alt: 'Animal Husbandry Rural Entrepreneurship Training certificate awarded to Sadashiv Khandade in September 2022 (Aadhaar number redacted)',
    yearOrTag: '2022',
  },
]

export const PRODUCTS_SERVICES: ProductService[] = [
  {
    id: 'ps-livestock',
    category: 'Livestock',
    title: 'Healthy Goats & Breeding Stock',
    description:
      'Enquire directly for current goat availability, age groups, and farm-visit scheduling.',
    items: ['Goats for sale', 'Breeding livestock', 'Direct farm visits'],
    availability: 'Available',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about Livestock (goats and current availability).',
  },
  {
    id: 'ps-agriculture',
    category: 'Agriculture',
    title: 'Sugarcane & Fresh Tomatoes',
    description:
      'Farm-grown sugarcane and vine-ripened tomatoes managed with attentive irrigation and crop care.',
    items: ['Sugarcane produce', 'Fresh tomatoes', 'Bulk harvest orders'],
    availability: 'Seasonal',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about Agricultural Produce (sugarcane and tomatoes).',
  },
  {
    id: 'ps-machinery',
    category: 'Machinery',
    title: 'Tractor & Equipment Services',
    description:
      'Dependable machinery support for land preparation, rotavator tillage, and farm hauling needs.',
    items: ['Tractor services', 'Rotavator & tillage', 'Field preparation'],
    availability: 'Enquire',
    whatsappMessage:
      'Hello REDDY FARM! I would like to enquire about Tractor and Machinery services.',
  },
  {
    id: 'ps-other',
    category: 'Other Crops',
    title: 'Seasonal Farm Produce',
    description:
      'Additional rotating seasonal crops grown according to soil health and annual climate cycles.',
    items: ['Seasonal vegetables', 'Rotation crops', 'Fresh farm enquiries'],
    availability: 'Seasonal',
    whatsappMessage:
      'Hello REDDY FARM! I would like to know about currently available seasonal crops.',
  },
]

export const FARM_UPDATES: FarmUpdate[] = [
  {
    id: 'u-1',
    tag: 'Livestock',
    title: 'Reddy Goat Farm Open for Enquiries',
    detail:
      'Healthy livestock ready for farm visits and enquiries. Message us directly to check current stock details.',
    status: 'Active',
    window: 'Year-Round',
    actionLabel: 'Check Goat Stock',
    icon: 'livestock',
    whatsappMessage:
      'Hello REDDY FARM! I would like to check current goat availability and schedule a farm visit.',
  },
  {
    id: 'u-2',
    tag: 'Produce',
    title: 'Seasonal Tomato & Sugarcane Cycles',
    detail:
      'Crop readiness and bulk availability updates are shared directly ahead of each harvest window.',
    status: 'Ongoing',
    window: 'Seasonal Cycle',
    actionLabel: 'Ask About Produce',
    icon: 'produce',
    whatsappMessage:
      'Hello REDDY FARM! Please share current availability for fresh tomatoes and sugarcane.',
  },
  {
    id: 'u-3',
    tag: 'Services',
    title: 'Agro Machinery & Field Prep Booking',
    detail:
      'Check open scheduling slots for tractor, rotavator tillage, and local land preparation support.',
    status: 'Upcoming',
    window: 'Advance Booking',
    actionLabel: 'Check Machinery Slots',
    icon: 'services',
    whatsappMessage:
      'Hello REDDY FARM! I would like to check tractor and rotavator slot availability.',
  },
]

export const SEASONAL_SNAPSHOT: SeasonalSnapshotItem[] = [
  { id: 's-1', name: 'Goats & Livestock', state: 'Open Now', tone: 'leaf' },
  { id: 's-2', name: 'Sugarcane', state: 'Seasonal', tone: 'beige' },
  { id: 's-3', name: 'Fresh Tomatoes', state: 'Seasonal', tone: 'beige' },
  { id: 's-4', name: 'Tractor & Rotavator', state: 'By Booking', tone: 'cream' },
]
