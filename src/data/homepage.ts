import type {
  DeveloperBrand,
  EventItem,
  FaqItem,
  JourneyStep,
  MarketCity,
  MediaStory,
  OfficeLocation,
  PresenceStat,
  ProjectItem,
  ValuePillar,
  VideoTestimonial,
  WhyFeature,
} from "@/types/homepage";

export const TRUSTED_DEVELOPERS: DeveloperBrand[] = [
  { id: "palm-olympia", name: "Palm Olympia" },
  { id: "m3m", name: "M3M" },
  { id: "lodha", name: "LODHA" },
  { id: "dlf", name: "DLF" },
  { id: "sobha", name: "SOBHA Realty" },
  { id: "omaxe", name: "OMAXE" },
  { id: "emaar", name: "EMAAR India" },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "samsara-vilasa",
    title: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    city: "Gurgaon",
    price: "₹ 4.97 Cr*",
    configuration: "3, 4 BHK",
    possession: "Dec 2027",
    investmentScore: "8.2/10",
    badge: "Luxury",
    developer: "adani",
    categories: ["Newest", "Luxury", "Under Construction"],
    image: "/images/project-samsara.jpg",
    featured: true,
  },
  {
    id: "ace-the-nest",
    title: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    city: "Noida",
    price: "₹ 55 Lakhs*",
    configuration: "1 BHK residences",
    possession: "Dec 2026",
    investmentScore: "8.4/10",
    badge: "New Launch",
    developer: "ace",
    categories: ["Newest", "Highest ROI", "Under Construction"],
    image: "/images/city-noida.jpg",
  },
  {
    id: "m3m-capital",
    title: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    city: "Gurgaon",
    price: "₹ 2.93 Cr*",
    configuration: "2, 4 BHK residences",
    possession: "Dec 2026",
    investmentScore: "8.4/10",
    badge: "Premium",
    developer: "m3m",
    categories: ["Newest", "Highest ROI", "Luxury", "Ready To Move"],
    image: "/images/city-pune.jpg",
  },
  {
    id: "emaar-urban-oasis",
    title: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    city: "Gurgaon",
    price: "₹ 4 Cr*",
    configuration: "3, 4 BHK residences",
    possession: "Dec 2027",
    investmentScore: "8.4/10",
    badge: "High ROI",
    developer: "emaar",
    categories: ["Newest", "Highest ROI", "Luxury", "Under Construction"],
    image: "/images/office-dubai.jpg",
  },
  {
    id: "lodha-bellevue",
    title: "Lodha Bellevue Towers",
    location: "Mahalaxmi, Mumbai",
    city: "Mumbai",
    price: "₹ 6.20 Cr*",
    configuration: "3, 4, 5 BHK",
    possession: "Ready",
    investmentScore: "8.7/10",
    badge: "Ready To Move",
    developer: "emaar",
    categories: ["Ready To Move", "Luxury", "Highest ROI"],
    image: "/images/city-mumbai.jpg",
  },
  {
    id: "sobha-neopolis",
    title: "Sobha Neopolis Residences",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    price: "₹ 2.45 Cr*",
    configuration: "3, 4 BHK",
    possession: "Jun 2027",
    investmentScore: "8.5/10",
    badge: "High ROI",
    developer: "m3m",
    categories: ["Highest ROI", "Under Construction", "Ready To Move"],
    image: "/images/office-kolkata.jpg",
  },
];

export const MARKET_CITIES: MarketCity[] = [
  {
    id: "gurgaon",
    name: "Gurgaon",
    avgPrice: "₹ 16,500",
    image: "/images/project-samsara.jpg",
  },
  {
    id: "noida",
    name: "Noida",
    avgPrice: "₹ 6,250",
    image: "/images/city-noida.jpg",
  },
  {
    id: "pune",
    name: "Pune",
    avgPrice: "₹ 9,200",
    image: "/images/city-pune.jpg",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    avgPrice: "₹ 27,000",
    image: "/images/city-mumbai.jpg",
  },
  {
    id: "bangalore",
    name: "Bangalore",
    avgPrice: "₹ 11,000",
    image: "/images/office-kolkata.jpg",
  },
];

export const MARKET_INSIGHTS: MediaStory[] = [
  {
    id: "regional-plan-2041",
    badge: "Market Insights",
    title: "Regional Plan 2041: A New Era for NCR",
    description: "Featured by: United News of India.",
    source: "UNI",
    sourceStyle: "uni",
    image: "/images/city-noida.jpg",
    subOverlay: "Featured News",
    headlineOverlay:
      "Realtors see NCR's Regional Plan 2041 as a decisive move towards infrastructure development",
  },
  {
    id: "returns-today",
    badge: "Market Insights",
    title: "What Really Determines Real Estate Returns Today",
    description:
      "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    source: "Outlook",
    sourceStyle: "outlook",
    image: "/images/office-dubai.jpg",
    subOverlay: "Media Publication",
    headlineOverlay: "Infrastructure-led corridors driving long-term returns",
  },
  {
    id: "jewar-airport",
    badge: "Market Insights",
    title:
      "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    description:
      "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment zones.",
    source: "NEWS18",
    sourceStyle: "news18",
    image: "/images/city-pune.jpg",
    subOverlay: "Market Report",
    headlineOverlay: "Yamuna Expressway emerges as a top growth corridor",
  },
  {
    id: "north-chennai",
    badge: "Market Insights",
    title: "North Chennai's New Momentum",
    description:
      "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    source: "TIMES PROPERTY",
    sourceStyle: "times",
    image: "/images/city-mumbai.jpg",
    subOverlay: "Media Publication",
    headlineOverlay: "Emerging residential hotspots reshaping metro India",
  },
  {
    id: "nri-investment-trends",
    badge: "Market Insights",
    title: "Why NRIs Are Doubling Down on Grade-A Indian Luxury Homes",
    description:
      "Strong rental yields, transparent RERA regulations, and rupee dynamics fuel record overseas inflows.",
    source: "UNI",
    sourceStyle: "uni",
    image: "/images/project-samsara.jpg",
    subOverlay: "NRI Desk",
    headlineOverlay: "Record NRI demand across Gurugram, Noida & Mumbai",
  },
  {
    id: "commercial-yields",
    badge: "Market Insights",
    title: "Commercial Real Estate vs Residential: 2026 Yield Outlook",
    description:
      "Comparing capital appreciation, lease stability, and liquidity across top metro micro-markets.",
    source: "Outlook",
    sourceStyle: "outlook",
    image: "/images/journey-banner.jpg",
    subOverlay: "Research Brief",
    headlineOverlay: "Data-backed portfolio allocation for modern investors",
  },
  {
    id: "dwarka-expressway",
    badge: "Market Insights",
    title: "Dwarka Expressway: Micro-Market Appreciation Tracker",
    description:
      "How enhanced airport connectivity is driving sustained price discovery across Sectors 102–114.",
    source: "NEWS18",
    sourceStyle: "news18",
    image: "/images/office-kolkata.jpg",
    subOverlay: "Corridor Analysis",
    headlineOverlay: "Tracking 5-year CAGR across key NCR expressways",
  },
  {
    id: "smart-home-buying",
    badge: "Market Insights",
    title: "RERA Checklist Every First-Time Homebuyer Should Verify",
    description:
      "Essential title checks, escrow compliance, and builder delivery history before signing.",
    source: "TIMES PROPERTY",
    sourceStyle: "times",
    image: "/images/journey-select.jpg",
    subOverlay: "Buyer Guide",
    headlineOverlay: "Smart due diligence before your booking decision",
  },
];

export const AWARDS_LIST: MediaStory[] = [
  {
    id: "et-iconic-consultancy",
    badge: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    description: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
    sourceStyle: "et",
    image: "/images/team-group.jpg",
  },
  {
    id: "et-excellence-2025",
    badge: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    description: "Awarded in ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
    sourceStyle: "coverage",
    image: "/images/journey-meet.jpg",
  },
  {
    id: "emerging-proptech",
    badge: "Award",
    title: "Emerging Proptech Brand of the Year",
    description: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
    sourceStyle: "et",
    image: "/images/journey-banner.jpg",
  },
  {
    id: "advisory-services-2024",
    badge: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    description: "Awarded in Times Realty & Infrastructure Conclave",
    source: "Times Realty",
    sourceStyle: "badge",
    image: "/images/faq-consultation.jpg",
  },
];

export const WHY_FEATURES: WhyFeature[] = [
  {
    id: "verified-network",
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    icon: "shield",
    tone: "pink",
  },
  {
    id: "strategic-advisory",
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    icon: "rupee",
    tone: "green",
  },
  {
    id: "research-led-insights",
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    icon: "chart",
    tone: "blue",
  },
  {
    id: "end-to-end-assistance",
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    icon: "handshake",
    tone: "amber",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "noida-hq",
    city: "Noida HQ",
    type: "Head Office",
    address:
      "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/city-noida.jpg",
    mapUrl: "https://maps.google.com/?q=Sector+136+Noida",
  },
  {
    id: "gurgaon",
    city: "Gurgaon",
    type: "Experience Centre",
    address:
      "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/project-samsara.jpg",
    mapUrl: "https://maps.google.com/?q=JMD+Megapolis+Gurgaon",
  },
  {
    id: "dubai",
    city: "Dubai",
    type: "Experience Centre",
    address:
      "2907, Conrad Business Towers, Near to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-dubai.jpg",
    mapUrl: "https://maps.google.com/?q=Conrad+Business+Tower+Dubai",
  },
  {
    id: "mumbai",
    city: "Mumbai (Thane West)",
    type: "Experience Centre",
    address:
      "B-604, 6th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/city-mumbai.jpg",
    mapUrl: "https://maps.google.com/?q=Lodha+Supremus+Thane+West",
  },
  {
    id: "pune",
    city: "Pune",
    type: "Head Office",
    address:
      "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/city-pune.jpg",
    mapUrl: "https://maps.google.com/?q=Nyati+Emporious+Baner+Pune",
  },
  {
    id: "bangalore",
    city: "Bangalore",
    type: "Head Office",
    address:
      "307, Jay Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/journey-banner.jpg",
    mapUrl: "https://maps.google.com/?q=HRBR+Layout+Bengaluru",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    type: "Head Office",
    address:
      "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/faq-consultation.jpg",
    mapUrl: "https://maps.google.com/?q=Manjeera+Trinity+Corporate+Hyderabad",
  },
  {
    id: "kolkata",
    city: "Kolkata",
    type: "Head Office",
    address:
      "Mani Casadona, Unit No. 5WS26, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/office-kolkata.jpg",
    mapUrl: "https://maps.google.com/?q=Mani+Casadona+Newtown+Kolkata",
  },
];

export const PRESENCE_STATS: PresenceStat[] = [
  {
    id: "centres",
    value: "8",
    title: "Experience Centres",
    subtitle: "Across India's key markets",
    icon: "building",
  },
  {
    id: "advisors",
    value: "200+",
    title: "Investment Advisors",
    subtitle: "Certified real estate experts",
    icon: "users",
  },
  {
    id: "meetings",
    value: "5,000+",
    title: "Client Meetings",
    subtitle: "Successful consultations",
    icon: "handshake",
  },
  {
    id: "pan-india",
    title: "Pan India Presence",
    subtitle: "Strong footprint. Local expertise. National reach.",
    icon: "pin",
  },
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "rahul-nisha",
    name: "Rahul & Nisha Malhotra",
    role: "Homebuyers",
    city: "Noida",
    quote:
      "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
    image: "/images/testimonial-main.jpg",
    duration: "2:14",
  },
  {
    id: "vikram-mehta",
    name: "Vikram Mehta",
    role: "Investor",
    city: "Mumbai",
    quote:
      "Their micro-market research helped us pick an appreciating corridor in Thane West. From site visits to paperwork, every milestone felt transparent and well managed.",
    image: "/images/journey-meet.jpg",
    duration: "1:52",
  },
  {
    id: "rahul-sharma",
    name: "Rahul Sharma",
    role: "Homebuyer",
    city: "Gurugram",
    quote:
      "InvestoXpert shortlisted only RERA-verified Grade A builders matching our budget and possession timeline. We saved weeks of guesswork and secured our dream home.",
    image: "/images/journey-banner.jpg",
    duration: "2:35",
  },
  {
    id: "rajeev-mehta",
    name: "Rajeev Mehta",
    role: "NRI Investor",
    city: "Pune",
    quote:
      "Managing a property purchase remotely from abroad can be stressful, yet the Pune advisory desk handled virtual walkthroughs, documentation, and loan coordination seamlessly.",
    image: "/images/faq-consultation.jpg",
    duration: "2:08",
  },
];

export const PAST_EVENTS: EventItem[] = [
  {
    id: "mappic-2025",
    title: "MAPPIC 2025",
    city: "Delhi",
    attendees: "150+ Attendees",
    image: "/images/journey-banner.jpg",
    isWide: true,
  },
  {
    id: "property-expo",
    title: "InvestoXpert Property Expo",
    city: "Noida",
    attendees: "350+ Attendees",
    image: "/images/journey-meet.jpg",
  },
  {
    id: "maha-property-day-2024",
    title: "Maha Property Day 2024",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/team-group.jpg",
  },
  {
    id: "maha-property-day",
    title: "Maha Property Day",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/faq-consultation.jpg",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description:
      "Browse verified properties and choose the one that fits your needs and budget.",
    icon: "search",
    image: "/images/journey-select.jpg",
    layout: "image-left",
  },
  {
    number: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step Of The Way",
    description:
      "Get expert advice to help you make the right decision with confidence.",
    icon: "expert",
    image: "/images/journey-meet.jpg",
    layout: "image-right",
  },
  {
    number: "03",
    title: "Visit Property",
    subtitle: "See It For Yourself",
    description:
      "Schedule a visit and experience the property firsthand before making your choice.",
    icon: "visit",
    image: "/images/project-samsara.jpg",
    layout: "image-left",
  },
  {
    number: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description:
      "We help you find the right home loan with guidance throughout the process.",
    icon: "loan",
    image: "/images/journey-loan.jpg",
    layout: "image-right",
  },
  {
    number: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description:
      "Complete the paperwork with our support and book your new home.",
    icon: "book",
    image: "/images/faq-consultation.jpg",
    layout: "image-left",
  },
  {
    number: "06",
    title: "Customer Support",
    subtitle: "We're Here for You",
    description:
      "Even after your purchase, we're here to help with any questions or assistance you need.",
    icon: "support",
    image: "/images/journey-banner.jpg",
    layout: "image-right",
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "integrity",
    title: "INTEGRITY",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    icon: "shield",
  },
  {
    id: "accountability",
    title: "ACCOUNTABILITY",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    icon: "clipboard",
  },
  {
    id: "client-commitment",
    title: "CLIENT COMMITMENT",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: "handshake",
  },
  {
    id: "excellence",
    title: "EXCELLENCE",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: "trophy",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "Our advisors combine local micro-market data, builder track-record verification, and your personal budget or ROI goals to shortlist Grade-A properties — guiding you from discovery through site visits and final booking.",
  },
  {
    id: "faq-2",
    question: "Do you charge any fees for consultation?",
    answer:
      "Initial property discovery and investment advisory consultations with InvestoXpert are completely free of charge for homebuyers.",
  },
  {
    id: "faq-3",
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes. Our dedicated NRI Desk assists overseas buyers with virtual walkthroughs, RERA due diligence, power-of-attorney documentation, FEMA compliance guidance, and home loan coordination.",
  },
  {
    id: "faq-4",
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Click 'Schedule a Free Consultation' or call our advisory desk at +91 98800 83870. We can arrange an in-person experience centre visit, chauffeur-assisted site tour, or live video consultation.",
  },
  {
    id: "faq-5",
    question: "What documents are required to book a property?",
    answer:
      "Typically you need government-issued ID proof (PAN and Aadhaar/Passport), address proof, recent passport-sized photographs, and the booking amount cheque/NEFT details. For loans, income documents are also collected.",
  },
];
