export const brand = {
  name: "Meridian",
  legal: "Meridian Leads",
  product: "Lead Framework",
  tagline: "Exclusive, verified leads — delivered while intent is still hot.",
}

export type Vertical = {
  slug: string
  name: string
  category: string
  exclusivePrice: number
  sharedPrice: number
  monthlyVolume: number
  avgScore: number
  sla: string
  exclusiveShare: number
  description: string
  longform: string
  intentSignals: string[]
  filters: string[]
}

export type LeadStatus = "new" | "claimed" | "contacted" | "qualified" | "lost"

export type Lead = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  verticalSlug: string
  city: string
  state: string
  zip: string
  score: number
  status: LeadStatus
  exclusive: boolean
  createdAt: string
  source: string
  answers: { label: string; value: string }[]
}

export const verticals: Vertical[] = [
  {
    slug: "home-insurance",
    name: "Home insurance",
    category: "Insurance",
    exclusivePrice: 42,
    sharedPrice: 18,
    monthlyVolume: 18400,
    avgScore: 86,
    sla: "under 90 seconds",
    exclusiveShare: 0.71,
    description: "Homeowners actively shopping coverage after a move, refinance, or renewal notice.",
    longform:
      "Pinged at the moment a homeowner compares carriers. We confirm occupancy, dwelling type, and a real contact path before the lead hits your desk.",
    intentSignals: ["Quoted 2+ carriers", "Owns the property", "Coverage start < 30 days"],
    filters: ["Owner-occupied", "Dwelling value $250k+", "No prior lapse"],
  },
  {
    slug: "auto-insurance",
    name: "Auto insurance",
    category: "Insurance",
    exclusivePrice: 28,
    sharedPrice: 11,
    monthlyVolume: 31200,
    avgScore: 83,
    sla: "under 60 seconds",
    exclusiveShare: 0.64,
    description: "Drivers requesting a new policy quote with vehicle and ZIP already captured.",
    longform:
      "High-velocity auto shoppers. Each record includes vehicles, current carrier, and a TrustedForm certificate so your compliance stack stays clean.",
    intentSignals: ["Active quote request", "Licensed driver", "Valid mobile"],
    filters: ["Multi-vehicle", "Good license status", "Age 25–64"],
  },
  {
    slug: "medicare-advantage",
    name: "Medicare Advantage",
    category: "Insurance",
    exclusivePrice: 38,
    sharedPrice: 16,
    monthlyVolume: 9600,
    avgScore: 88,
    sla: "under 2 minutes",
    exclusiveShare: 0.78,
    description: "Age-in and AEP shoppers who asked for a licensed agent callback.",
    longform:
      "TCPA-clean Medicare intake with consent language timestamped. Scoped to AEP, OEP, and age-in windows so you are not buying off-season noise.",
    intentSignals: ["Age 64+", "Requested callback", "Plan comparison started"],
    filters: ["AEP / OEP only", "U.S. resident", "No DNC"],
  },
  {
    slug: "personal-injury",
    name: "Personal injury",
    category: "Legal",
    exclusivePrice: 95,
    sharedPrice: 36,
    monthlyVolume: 4200,
    avgScore: 91,
    sla: "under 3 minutes",
    exclusiveShare: 0.82,
    description: "Recent incidents with injury, liability signal, and a request for counsel.",
    longform:
      "Intake attorneys get incident date, injury type, and insurance status before first call. Exclusive by default in most metros.",
    intentSignals: ["Incident < 24 months", "Injury reported", "Seeking attorney"],
    filters: ["Not previously represented", "Police report available", "Med treatment"],
  },
  {
    slug: "mortgage-refi",
    name: "Mortgage refinance",
    category: "Lending",
    exclusivePrice: 55,
    sharedPrice: 22,
    monthlyVolume: 7800,
    avgScore: 84,
    sla: "under 2 minutes",
    exclusiveShare: 0.69,
    description: "Homeowners checking rates with estimated equity and credit band attached.",
    longform:
      "Rate-shoppers who completed a soft-intent form and passed a basic credit band. Built for loan officers who close on speed, not spray.",
    intentSignals: ["Owns home", "Credit band captured", "Requested rate check"],
    filters: ["LTV under 80%", "Primary residence", "FICO 680+"],
  },
  {
    slug: "solar",
    name: "Residential solar",
    category: "Home services",
    exclusivePrice: 72,
    sharedPrice: 28,
    monthlyVolume: 5400,
    avgScore: 87,
    sla: "under 4 minutes",
    exclusiveShare: 0.75,
    description: "Homeowners requesting a roof assessment with bill range and ownership confirmed.",
    longform:
      "Utility bill range, roof access, and ownership are confirmed before delivery. We suppress renters and apartments by default.",
    intentSignals: ["Monthly bill $150+", "Owns home", "Wants assessment"],
    filters: ["Single-family", "Sunbelt metros", "No HOA block"],
  },
  {
    slug: "hvac",
    name: "HVAC replacement",
    category: "Home services",
    exclusivePrice: 48,
    sharedPrice: 19,
    monthlyVolume: 6100,
    avgScore: 85,
    sla: "under 5 minutes",
    exclusiveShare: 0.73,
    description: "System failure or replacement quotes from homeowners in serviceable ZIPs.",
    longform:
      "Seasonal surge inventory with equipment age and urgency flagged. Exclusive leads are capped per contractor so your techs are not racing five others.",
    intentSignals: ["System 10+ years", "Owner-occupied", "Requested quote"],
    filters: ["Replace vs repair", "Same-day window", "Credit available"],
  },
  {
    slug: "business-insurance",
    name: "Business insurance",
    category: "Commercial",
    exclusivePrice: 64,
    sharedPrice: 24,
    monthlyVolume: 3900,
    avgScore: 89,
    sla: "under 3 minutes",
    exclusiveShare: 0.8,
    description: "SMB owners shopping GL, BOP, or workers’ comp with employee count attached.",
    longform:
      "Commercial intake that asks the questions a rater actually needs: NAICS-adjacent category, headcount, and current carrier. Exclusive to one agency in-market.",
    intentSignals: ["Has EIN or LLC", "Employee count", "Coverage gap < 45 days"],
    filters: ["1–50 employees", "U.S. entity", "Not a trucking risk"],
  },
]

export const leads: Lead[] = [
  {
    id: "ML-48291",
    firstName: "Elena",
    lastName: "Voss",
    email: "elena.voss@proton.me",
    phone: "(512) 555-0144",
    verticalSlug: "home-insurance",
    city: "Austin",
    state: "TX",
    zip: "78704",
    score: 94,
    status: "new",
    exclusive: true,
    createdAt: "2026-08-19T18:04:00.000Z",
    source: "Compare form",
    answers: [
      { label: "Occupancy", value: "Owner-occupied" },
      { label: "Dwelling", value: "Single-family, 2014" },
      { label: "Coverage start", value: "14 days" },
      { label: "Current carrier", value: "State Farm" },
    ],
  },
  {
    id: "ML-48274",
    firstName: "Marcus",
    lastName: "Chen",
    email: "mchen@outlook.com",
    phone: "(206) 555-0192",
    verticalSlug: "solar",
    city: "Bellevue",
    state: "WA",
    zip: "98004",
    score: 91,
    status: "claimed",
    exclusive: true,
    createdAt: "2026-08-19T17:41:00.000Z",
    source: "Utility partner",
    answers: [
      { label: "Monthly bill", value: "$240–$320" },
      { label: "Roof", value: "Composite, south-facing" },
      { label: "Ownership", value: "Owns" },
    ],
  },
  {
    id: "ML-48260",
    firstName: "Priya",
    lastName: "Nair",
    email: "priya.nair@gmail.com",
    phone: "(847) 555-0160",
    verticalSlug: "medicare-advantage",
    city: "Evanston",
    state: "IL",
    zip: "60201",
    score: 88,
    status: "contacted",
    exclusive: true,
    createdAt: "2026-08-19T16:22:00.000Z",
    source: "Age-in campaign",
    answers: [
      { label: "Age-in", value: "65 in 41 days" },
      { label: "Current", value: "Original Medicare" },
      { label: "Prescriptions", value: "4 medications" },
    ],
  },
  {
    id: "ML-48251",
    firstName: "Jonah",
    lastName: "Reed",
    email: "jreed@fastmail.com",
    phone: "(303) 555-0118",
    verticalSlug: "personal-injury",
    city: "Denver",
    state: "CO",
    zip: "80205",
    score: 96,
    status: "qualified",
    exclusive: true,
    createdAt: "2026-08-19T15:08:00.000Z",
    source: "Legal intake",
    answers: [
      { label: "Incident", value: "Rear-end, 11 days ago" },
      { label: "Injury", value: "Cervical strain, ER visit" },
      { label: "Counsel", value: "Not represented" },
    ],
  },
  {
    id: "ML-48233",
    firstName: "Amelia",
    lastName: "Brooks",
    email: "abrooks@icloud.com",
    phone: "(404) 555-0177",
    verticalSlug: "mortgage-refi",
    city: "Decatur",
    state: "GA",
    zip: "30030",
    score: 82,
    status: "new",
    exclusive: false,
    createdAt: "2026-08-19T14:55:00.000Z",
    source: "Rate check",
    answers: [
      { label: "Estimated equity", value: "$180k" },
      { label: "Credit band", value: "720–759" },
      { label: "Loan purpose", value: "Rate-and-term" },
    ],
  },
  {
    id: "ML-48218",
    firstName: "Diego",
    lastName: "Salazar",
    email: "diego.s@hey.com",
    phone: "(602) 555-0133",
    verticalSlug: "hvac",
    city: "Phoenix",
    state: "AZ",
    zip: "85016",
    score: 90,
    status: "new",
    exclusive: true,
    createdAt: "2026-08-19T14:12:00.000Z",
    source: "Service form",
    answers: [
      { label: "System age", value: "14 years" },
      { label: "Issue", value: "No cooling, 108°F" },
      { label: "Window", value: "Today / tomorrow" },
    ],
  },
  {
    id: "ML-48199",
    firstName: "Hannah",
    lastName: "Cole",
    email: "hannah.cole@gmail.com",
    phone: "(615) 555-0184",
    verticalSlug: "auto-insurance",
    city: "Nashville",
    state: "TN",
    zip: "37203",
    score: 79,
    status: "lost",
    exclusive: false,
    createdAt: "2026-08-19T12:40:00.000Z",
    source: "Quote widget",
    answers: [
      { label: "Vehicles", value: "2" },
      { label: "Current carrier", value: "Geico" },
      { label: "Incidents", value: "None, 5 years" },
    ],
  },
  {
    id: "ML-48180",
    firstName: "Owen",
    lastName: "Park",
    email: "owen.park@company.com",
    phone: "(312) 555-0109",
    verticalSlug: "business-insurance",
    city: "Chicago",
    state: "IL",
    zip: "60607",
    score: 93,
    status: "claimed",
    exclusive: true,
    createdAt: "2026-08-19T11:17:00.000Z",
    source: "SMB intake",
    answers: [
      { label: "Entity", value: "LLC, est. 2019" },
      { label: "Headcount", value: "12" },
      { label: "Coverage", value: "BOP + WC" },
    ],
  },
]

export const testimonials = [
  {
    quote:
      "We stopped buying shared garbage. Exclusive Meridian home leads close at 2.4× our previous vendor.",
    name: "Claire Dutton",
    role: "VP, Gulf Coast Insurance",
  },
  {
    quote:
      "The desk actually feels like a desk. Score, consent, and the call window are sitting there before we dial.",
    name: "Andre Molina",
    role: "Intake director, Hale & Reed",
  },
  {
    quote:
      "Solar volume without the renter problem. That alone paid for the exclusive tier in week one.",
    name: "Sofia Lang",
    role: "Owner, Helio Path",
  },
]

export const trustMarks = [
  "TCPA consent logged",
  "TrustedForm certs",
  "Jornaya LeadiD",
  "SOC 2 Type II",
]

export function getVertical(slug: string) {
  return verticals.find((item) => item.slug === slug)
}

export function getLead(id: string) {
  return leads.find((item) => item.id === id)
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatVolume(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

export function leadName(lead: Lead) {
  return `${lead.firstName} ${lead.lastName}`
}

export function verticalName(slug: string) {
  return getVertical(slug)?.name ?? slug
}
