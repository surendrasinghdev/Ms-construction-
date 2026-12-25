export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${BASE_PATH}${p}`;

export const site = {
  name: "M S Construction",
  short: "MS Construction",
  tagline: "All types of civil works, manpower supply & plumbing",
  gstin: "09NKPPK7181G1ZA",
  address: {
    line1: "A/54A, Sector-72",
    line2: "Noida, Gautam Buddha Nagar",
    line3: "Uttar Pradesh - 201301",
  },
  contacts: [
    { name: "Madhav Singh", role: "Proprietor", phone: "9810276881" },
    { name: "Dinesh", role: "Site & Manpower", phone: "8882097369" },
  ],
  email: "info@msconstruction.in", // placeholder - replace with real email
  whatsapp: "919810276881",
  hours: "Mon - Sat, 8:30 AM - 7:30 PM",
  established: 2012, // placeholder
};

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

// Real photos from M S Construction sites (public/images/work).
const w = (n: string) => asset(`/images/work/${n}.jpg`);
export const WORK = {
  villaFront: w("villa-front"), villaDriveway: w("villa-driveway"), villaProgress: w("villa-progress"),
  villaSide: w("villa-side"), villaEvening: w("villa-evening"), modernWhite: w("modern-white"),
  facadeModern: w("facade-modern"), structureG4: w("structure-g4"), structureStreet: w("structure-street"),
  structureFront: w("structure-front"), structureSide: w("structure-side"), pgBuilding: w("pg-building"),
  brickHouse: w("brick-house"), brickHouse2: w("brick-house-2"), gableHouse: w("gable-house"),
  villaDusk: w("villa-dusk"), modernWhiteFull: w("modern-white-full"), louverFacade: w("louver-facade"),
  marbleFacade: w("marble-facade"),
  owner: w("owner-avatar"), ownerCard: w("owner-card"),
};

// Every image is a list: if the first one fails to load the next is tried.
export const IMG = {
  hero: [WORK.villaFront, u("1541888946425-d81bb19240f5", 2000), u("1504307651254-35680f356dfd", 2000), u("1503387762-592deb58ef4e", 2000)],
  site: [WORK.structureG4, u("1504307651254-35680f356dfd"), u("1541888946425-d81bb19240f5")],
  blueprint: [u("1503387762-592deb58ef4e"), u("1531834685032-c34bf0d84c77")],
  workers: [WORK.villaDriveway, u("1581094794329-c8112a89af12"), u("1589939705384-5185137a7f0f"), u("1504307651254-35680f356dfd")],
  helmet: [u("1589939705384-5185137a7f0f"), u("1581094794329-c8112a89af12")],
  crane: [WORK.structureFront, u("1429497419816-9ca5cfb4571a"), u("1541888946425-d81bb19240f5")],
  house1: [WORK.villaFront, u("1600585154340-be6161a56a0c"), u("1600596542815-ffad4c1539a9")],
  house2: [WORK.modernWhite, u("1600596542815-ffad4c1539a9"), u("1512917774080-9991f1c4c750")],
  house3: [WORK.facadeModern, u("1512917774080-9991f1c4c750"), u("1600585154340-be6161a56a0c")],
  house4: [WORK.villaSide, u("1560518883-ce09059eeffa"), u("1600585154340-be6161a56a0c")],
  apartment: [WORK.pgBuilding, u("1545324418-cc1a3fa10c00"), u("1486406146926-c627a92ad1ab")],
  commercial: [WORK.pgBuilding, u("1486406146926-c627a92ad1ab"), u("1487958449943-2429e8be8625")],
  building: [WORK.structureStreet, u("1487958449943-2429e8be8625"), u("1486406146926-c627a92ad1ab")],
  plumbing: [u("1585704032915-c3400ca199e7"), u("1607472586893-edb57bdc0e39"), u("1504917595217-d4dc5ebe6122")],
  pipes: [u("1607472586893-edb57bdc0e39"), u("1585704032915-c3400ca199e7")],
  interior: [u("1600607687939-ce8a6c25118c"), u("1600566753190-17f0baa2a6c3")],
  kitchen: [WORK.brickHouse, u("1556909114-f6e7ad7d3136"), u("1600607687939-ce8a6c25118c")],
  tools: [u("1504917595217-d4dc5ebe6122"), u("1581094794329-c8112a89af12")],
  team: [u("1531834685032-c34bf0d84c77"), u("1503387762-592deb58ef4e")],
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: keyof typeof ICONS;
  image: string[];
  intro: string;
  body: string;
  includes: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
};

export const ICONS = {
  civil: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M3 10h18",
  house: "M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5",
  commercial: "M4 21V5l8-2v18M12 7h8v14M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2M2 21h20",
  manpower: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16.5 11a3 3 0 1 0 0-6M18 14c2.3.6 4 2.8 4 5.5",
  plumbing: "M4 6h7v4h5a4 4 0 0 1 4 4v2M4 3v6M20 20v1M17 18h6M4 10h3",
  renovation: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z",
} as const;

export const services: Service[] = [
  {
    slug: "civil-structural-works",
    title: "Civil & Structural Works",
    short: "Excavation, footings, RCC frame, slabs, brickwork and plaster - done to drawing, checked at every pour.",
    icon: "civil",
    image: IMG.site,
    intro:
      "The structure is the part of a building you can't redo. We handle the full civil scope - from marking and excavation to the last coat of plaster - with our own mistris, shuttering team and site supervisor.",
    body:
      "Every pour is checked before the concrete truck is called: reinforcement spacing, cover blocks, shuttering levels and props. We keep a simple daily site register so the owner and the structural engineer can see what was done, how many bags went in and what's planned for tomorrow.",
    includes: [
      "Site marking, excavation & PCC",
      "Footings, columns, beams and RCC slab casting",
      "Shuttering & centering (steel and ply)",
      "Bar bending as per structural drawing",
      "Brickwork / AAC block masonry",
      "Internal & external plaster, curing",
      "Boundary walls, ramps & retaining walls",
      "Basement and stilt parking structures",
    ],
    idealFor: ["Plot owners building a new house", "Builder-floor developers", "Contractors needing a reliable civil sub-contractor"],
    faqs: [
      { q: "Do you work on material + labour or labour-only?", a: "Both. Most clients in Noida prefer a labour contract with material bought by the owner, but we also quote turnkey (material + labour) per sq ft." },
      { q: "Who checks the structural work?", a: "We work strictly to the structural engineer's drawings and invite the engineer for a check before every slab pour." },
      { q: "How long does a G+3 structure take?", a: "Typically 5-7 months for the structure on a 100-200 sq yd plot, depending on approvals, weather and material supply." },
    ],
  },
  {
    slug: "residential-construction",
    title: "Residential Construction",
    short: "Independent houses and builder floors in Noida & NCR - from foundation to handover keys.",
    icon: "house",
    image: IMG.house1,
    intro:
      "Building your own house is a once-in-a-lifetime project. We take it from an empty plot to a finished, livable home - one contractor, one point of contact, one schedule.",
    body:
      "We usually start with a site visit and a rough per-sq-ft estimate, then a detailed BOQ once your architect's drawings are ready. Payments are linked to stages (foundation, each slab, brickwork, finishing) so you only pay for work that is actually done.",
    includes: [
      "Turnkey house construction (grey structure + finishing)",
      "Builder floors: stilt + 4 configurations",
      "Coordination with architect & structural engineer",
      "Electrical conduiting and plumbing during structure",
      "Flooring, tiling, POP, paint & woodwork",
      "Stage-wise billing with photo updates on WhatsApp",
    ],
    idealFor: ["Families building on their own plot", "Builder-floor investors", "NRIs who need regular remote updates"],
    faqs: [
      { q: "What is the construction cost per sq ft in Noida?", a: "It depends on specification. As a rough guide in 2026, grey structure runs around ₹1,450-1,750 per sq ft and full turnkey around ₹2,300-3,200 per sq ft. We give an exact BOQ after seeing drawings." },
      { q: "Can I supply my own material?", a: "Yes. Many owners buy cement, steel and tiles themselves; we then work on a labour-rate contract." },
    ],
  },
  {
    slug: "commercial-industrial",
    title: "Commercial & Industrial",
    short: "Shops, showrooms, offices, warehouses and factory sheds in Noida's industrial sectors.",
    icon: "commercial",
    image: IMG.commercial,
    intro:
      "Commercial work runs on deadlines - every week of delay is rent lost. We plan the job backwards from your opening date and staff the site accordingly.",
    body:
      "From shop fronts in market complexes to PEB-ready foundations for factory sheds in Sector 63, Phase-2 and Greater Noida, we handle civil, flooring and drainage work and coordinate with your fabrication and MEP vendors.",
    includes: [
      "Factory & warehouse civil work, PEB foundations",
      "Industrial flooring (VDF / trimix)",
      "Shops, showrooms and office fit-out civil work",
      "Toilet blocks, drainage and rainwater lines",
      "Repairs, additions and alterations in running premises",
    ],
    idealFor: ["Factory owners in Noida / Greater Noida", "Retail & showroom fit-outs", "Office renovations"],
    faqs: [
      { q: "Can you work at night or on Sundays?", a: "Yes, for running premises we schedule noisy work outside business hours." },
      { q: "Do you provide GST invoices?", a: "Yes, we are GST-registered (GSTIN 09NKPPK7181G1ZA) and raise proper tax invoices." },
    ],
  },
  {
    slug: "manpower-supply",
    title: "Manpower Supply",
    short: "Skilled and unskilled construction labour - masons, carpenters, bar benders, helpers - on short notice.",
    icon: "manpower",
    image: IMG.workers,
    intro:
      "Labour shortage stops more sites than anything else. We supply experienced, verified workers to builders, contractors and companies across Noida, Greater Noida and Ghaziabad.",
    body:
      "Our workers come with a team leader (mukadam) who reports to your site engineer. We handle their attendance, wages and stay, so you deal with one invoice instead of thirty people. Workers can be supplied daily, weekly or for the full project.",
    includes: [
      "Masons (mistri) and plaster teams",
      "Shuttering carpenters & bar benders",
      "Helpers / beldars for loading and site work",
      "Plumbers and plumber helpers",
      "Tile & marble fixers, painters",
      "Housekeeping and site cleaning crews",
    ],
    idealFor: ["Builders and developers", "Civil contractors with peak load", "Factories needing maintenance labour"],
    faqs: [
      { q: "How quickly can you send workers?", a: "For small teams (5-10 people) usually within 24-48 hours. Larger teams need 4-7 days' notice." },
      { q: "Are workers' IDs verified?", a: "Yes, we keep Aadhaar copies for every worker and can share the list with your security team." },
      { q: "How is billing done?", a: "Per man-day or per job, billed weekly or monthly with an attendance sheet." },
    ],
  },
  {
    slug: "plumbing-sanitation",
    title: "Plumbing & Sanitation",
    short: "Concealed CPVC/UPVC lines, bathrooms, tanks, pumps and drainage - pressure-tested before tiling.",
    icon: "plumbing",
    image: IMG.plumbing,
    intro:
      "Most leakage problems come from plumbing that was rushed before tiling. We lay, test and document every line so nothing has to be broken later.",
    body:
      "Every concealed line is pressure-tested and photographed before the wall is closed. You get the photos - so years later you still know where the pipes run. We also handle repair work: leakages, choke-ups, low pressure and fitting replacement.",
    includes: [
      "Concealed CPVC / UPVC / PPR water lines",
      "SWR drainage, floor traps and manholes",
      "Bathroom & kitchen fitting (Jaquar, Cera, Hindware etc.)",
      "Overhead & underground tank connections, pumps",
      "Geyser, RO and washing-machine points",
      "Leakage detection and repair",
    ],
    idealFor: ["New houses and builder floors", "Bathroom renovations", "Societies and commercial buildings"],
    faqs: [
      { q: "Do you do small repair jobs?", a: "Yes. Call Dinesh for a plumber visit within Noida - usually the same or next day." },
      { q: "Which pipe should I use?", a: "For hot and cold water inside the house we usually recommend CPVC; UPVC for outdoor cold lines; SWR for drainage. See our blog post on pipes for details." },
    ],
  },
  {
    slug: "renovation-finishing",
    title: "Renovation & Finishing",
    short: "Tiles, flooring, POP, paint, waterproofing and complete home makeovers.",
    icon: "renovation",
    image: [WORK.gableHouse, ...IMG.interior],
    intro:
      "Renovating a lived-in home needs a careful team - dust control, a clean site every evening and a schedule that lets your family keep living there.",
    body:
      "From a single bathroom to a full flat makeover, we break the old, fix what's hidden (plumbing, waterproofing, electrical conduits) and then finish it neatly. Rooftop and bathroom waterproofing is done before the monsoon with a written warranty.",
    includes: [
      "Vitrified tile, marble and granite flooring",
      "Bathroom & kitchen makeovers",
      "POP false ceiling and wall putty",
      "Interior & exterior painting",
      "Roof and bathroom waterproofing",
      "Additions: extra room, staircase, mumty",
    ],
    idealFor: ["Old houses needing an upgrade", "Flats before move-in", "Leakage and seepage problems"],
    faqs: [
      { q: "Can we stay in the house during renovation?", a: "In most cases yes. We work room by room and cover furniture and floors." },
      { q: "Do you give a warranty on waterproofing?", a: "Yes, written warranty on roof waterproofing, depending on the system chosen." },
    ],
  },
];

export const projects = [
  { title: "Modern Villa with Stone Cladding", place: "Sector 72, Noida", type: "Residential", year: "2026", image: [WORK.villaFront, ...IMG.house1.slice(1)], status: "Completed" },
  { title: "Builder Floor with Wooden Louvers", place: "Sector 50, Noida", type: "Residential", year: "2025", image: [WORK.modernWhiteFull, ...IMG.house2.slice(1)], status: "Completed" },
  { title: "G+3 Luxury Builder Floor", place: "Sector 44, Noida", type: "Residential", year: "2025", image: [WORK.facadeModern, ...IMG.house3.slice(1)], status: "Completed" },
  { title: "Villa - Elevation & Finishing", place: "Sector 72, Noida", type: "Residential", year: "2026", image: [WORK.villaSide, ...IMG.house4.slice(1)], status: "Completed" },
  { title: "Black Marble Facade Builder Floor", place: "Sector 27, Noida", type: "Residential", year: "2026", image: [WORK.marbleFacade, ...IMG.house3.slice(1)], status: "Ongoing" },
  { title: "Fluted Louver & Glass Elevation", place: "Sector 27, Noida", type: "Renovation", year: "2026", image: [WORK.louverFacade, ...IMG.house4.slice(1)], status: "Ongoing" },
  { title: "Villa - Facade & Profile Lighting", place: "Sector 72, Noida", type: "Residential", year: "2026", image: [WORK.villaDusk, ...IMG.house1.slice(1)], status: "Completed" },
  { title: "Co-living PG Building, G+4", place: "Sector 104, Noida", type: "Commercial", year: "2024", image: [WORK.pgBuilding, ...IMG.apartment.slice(1)], status: "Completed" },
  { title: "G+5 RCC Frame & Brickwork", place: "Hazipur, Sector 104, Noida", type: "Commercial", year: "2026", image: [WORK.structureG4, ...IMG.site.slice(1)], status: "Ongoing" },
  { title: "Multi-storey Structure Work", place: "Sector 104, Noida", type: "Commercial", year: "2026", image: [WORK.structureStreet, ...IMG.building.slice(1)], status: "Ongoing" },
  { title: "Brick-tile Elevation & Roofing", place: "Sector 41, Noida", type: "Renovation", year: "2026", image: [WORK.brickHouse, ...IMG.kitchen.slice(1)], status: "Ongoing" },
  { title: "Gable-roof Duplex Facade", place: "Sector 41, Noida", type: "Renovation", year: "2025", image: [WORK.gableHouse, ...IMG.house3.slice(1)], status: "Completed" },
];

export const testimonials = [
  {
    quote: "Madhav ji's team built our builder floor in Sector 70. What I liked most was the weekly photo update on WhatsApp - I'm in Bangalore and never felt out of the loop.",
    name: "Rajeev Malhotra",
    meta: "Plot owner, Noida",
  },
  {
    quote: "We needed 25 workers in a week for a slab cycle. Dinesh arranged it in four days with a proper mukadam. Billing was simple and on time.",
    name: "Anil Chauhan",
    meta: "Site Engineer, Greater Noida",
  },
  {
    quote: "Our bathroom leakage was a problem for 3 years. They found the actual source, fixed the lines and re-tiled. Zero issues this monsoon.",
    name: "Sunita Verma",
    meta: "Home owner, Sector 62",
  },
  {
    quote: "Factory shed foundation and trimix flooring done in 38 days. Team worked two shifts so our machines could come in on schedule.",
    name: "Harpreet Singh",
    meta: "Factory owner, Sector 63",
  },
  {
    quote: "Honest estimate, no hidden extras. When steel prices went up they told us in advance and helped us plan the purchase.",
    name: "Neha & Vikas Gupta",
    meta: "Villa owners, Sector 50",
  },
  {
    quote: "We've been taking manpower from M S Construction for three years on our society projects. Reliable people, no drama.",
    name: "Pradeep Tyagi",
    meta: "Project Manager, Ghaziabad",
  },
];

export const stats = [
  { value: "14+", label: "Years on Noida sites" },
  { value: "180+", label: "Projects delivered" },
  { value: "120+", label: "Workers on call" },
  { value: "6", label: "Districts in NCR served" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/", children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}/` })) },
  { label: "Projects", href: "/projects/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

export const heroSlides = [
  { label: "Construction", image: IMG.hero, kicker: "Civil contractor · Sector 72, Noida", title: ["Strong structures.", "Straight answers."], text: "From the first excavation to the last tap fitting - homes, builder floors and commercial sites across Noida & NCR, built by our own skilled team." },
  { label: "Turnkey Homes", image: IMG.house2, kicker: "Turnkey house construction", title: ["Your plot to your", "dream home."], text: "Foundation, structure, plumbing, flooring, paint - one contractor, one schedule, stage-wise payments and weekly photo updates on WhatsApp." },
  { label: "Manpower", image: IMG.workers, kicker: "Manpower supply across NCR", title: ["120+ skilled workers.", "Ready in 48 hours."], text: "Masons, shuttering carpenters, bar benders, plumbers and helpers - verified, supervised and billed on one simple invoice." },
];

export const marquee = ["RCC Structure", "Builder Floors", "Independent Houses", "Manpower Supply", "Plumbing & Sanitation", "Waterproofing", "Renovation", "Factory Sheds", "Tiles & Flooring", "Boundary Walls", "Shuttering", "POP & Painting"];

export const highlights = [
  { t: "Free Site Visit", d: "Anywhere in Noida & Greater Noida", icon: "M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
  { t: "Stage-wise Payment", d: "Pay only for work completed", icon: "M3 7h18v12H3zM3 11h18M7 15h3" },
  { t: "Own Skilled Team", d: "120+ masons, plumbers & helpers", icon: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16.5 11a3 3 0 1 0 0-6M18 14c2.3.6 4 2.8 4 5.5" },
  { t: "On-time Handover", d: "Written timeline in every contract", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" },
];

export const whyUs = [
  { t: "14+ years in Noida", d: "We know local soil, bylaws, Authority approvals and material markets.", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" },
  { t: "Transparent BOQ", d: "Item-wise estimate with brands - no one-line quotes, no hidden extras.", icon: "M9 4h6l1 2h3v15H5V6h3zM9 11h6M9 15h4" },
  { t: "Quality checks", d: "Steel, shuttering and levels checked before every pour.", icon: "M20 6 9 17l-5-5" },
  { t: "Branded material", d: "UltraTech, Tata Tiscon, Astral, Kajaria - or the brands you choose.", icon: "M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.6 6.5 19.5l1-6.3L3 8.9 9 8z" },
  { t: "Weekly WhatsApp updates", d: "Photos and progress every week - perfect for NRIs and busy owners.", icon: "M4 5h16v11H8l-4 4z" },
  { t: "Site safety", d: "Helmets, harnesses, safe scaffolding and a clean site every evening.", icon: "M4 15a8 8 0 0 1 16 0v2H4zM12 7V4M2 19h20" },
  { t: "GST invoices", d: "Registered firm (GSTIN 09NKPPK7181G1ZA) with proper billing.", icon: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" },
  { t: "After-handover support", d: "Snag fixes and plumbing support even after the job is done.", icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" },
];

export const packages = [
  {
    name: "Basic",
    rate: 1850,
    note: "Budget-friendly, solid build",
    popular: false,
    items: ["RCC frame with ISI steel (Fe 500)", "OPC/PPC cement - ACC / JK", "Red brick / AAC block walls", "Vitrified tiles up to ₹45/sq ft", "CPVC plumbing - Ashirvad / Supreme", "Distemper paint inside", "Standard CP fittings"],
  },
  {
    name: "Standard",
    rate: 2350,
    note: "Most chosen for builder floors",
    popular: true,
    items: ["Everything in Basic", "Tata Tiscon / Jindal steel", "UltraTech cement", "Vitrified tiles up to ₹70/sq ft", "Astral CPVC + Jaquar/Cera fittings", "Asian Paints Tractor Emulsion", "Roof waterproofing included", "Modular kitchen platform with granite"],
  },
  {
    name: "Premium",
    rate: 2950,
    note: "For luxury homes & villas",
    popular: false,
    items: ["Everything in Standard", "Italian marble / large-format tiles", "Jaquar premium / Kohler fittings", "Royale emulsion + texture walls", "POP false ceiling with cove lights", "Teak wood main door", "UPVC windows", "Elevation cladding & lighting"],
  },
];

export const brands = ["UltraTech", "ACC", "Ambuja", "Tata Tiscon", "Jindal Panther", "Astral Pipes", "Supreme", "Ashirvad", "Jaquar", "Cera", "Kajaria", "Somany", "Asian Paints", "Berger", "Finolex", "Dr. Fixit"];

export const areas = ["Noida Sector 1-168", "Greater Noida", "Greater Noida West", "Noida Extension", "Ghaziabad", "Indirapuram", "Vaishali", "Crossings Republik", "Raj Nagar Extension", "East Delhi", "Mayur Vihar", "Yamuna Expressway", "Dadri", "Faridabad"];

export const manpower = [
  { role: "Masons (Mistri)", count: "30+" },
  { role: "Helpers / Beldar", count: "45+" },
  { role: "Shuttering Carpenters", count: "15+" },
  { role: "Bar Benders", count: "10+" },
  { role: "Plumbers", count: "12+" },
  { role: "Tile & Marble Fixers", count: "8+" },
  { role: "Painters", count: "10+" },
  { role: "Site Supervisors", count: "6" },
];

export const team = [
  { name: "Madhav Singh", role: "Proprietor & Project Head", exp: "20+ yrs experience", photo: WORK.ownerCard },
  { name: "Dinesh", role: "Manpower & Site Coordination", exp: "12+ yrs experience" },
  { name: "Ramesh Yadav", role: "Senior Site Supervisor", exp: "15+ yrs experience" },
  { name: "Suresh Kumar", role: "Plumbing Head", exp: "10+ yrs experience" },
];

export const gallery = [
  WORK.villaFront, WORK.villaDriveway, WORK.marbleFacade, WORK.modernWhiteFull, WORK.villaProgress, WORK.structureG4,
  WORK.villaDusk, WORK.facadeModern, WORK.pgBuilding, WORK.louverFacade, WORK.brickHouse2, WORK.villaEvening,
  WORK.structureSide, WORK.gableHouse, WORK.villaSide,
].map((src) => [src]);
