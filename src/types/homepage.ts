export type PropertyIntent = "Buy" | "Rent" | "AI";

export type ProjectCategory =
  | "Newest"
  | "Highest ROI"
  | "Luxury"
  | "Ready To Move"
  | "Under Construction";

export type CityKey =
  | "Gurgaon"
  | "Noida"
  | "Pune"
  | "Mumbai"
  | "Bangalore";

export interface DeveloperBrand {
  id: string;
  name: string;
  tagline?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  city: CityKey;
  price: string;
  configuration: string;
  possession: string;
  investmentScore: string;
  badge: string;
  developer: "adani" | "ace" | "m3m" | "emaar";
  categories: ProjectCategory[];
  image: string;
  featured?: boolean;
}

export interface MarketCity {
  id: string;
  name: CityKey;
  avgPrice: string;
  image: string;
}

export interface MediaStory {
  id: string;
  badge: string;
  title: string;
  description: string;
  source: string;
  sourceStyle: "uni" | "outlook" | "news18" | "times" | "et" | "coverage" | "badge";
  image: string;
  headlineOverlay?: string;
  subOverlay?: string;
}

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "rupee" | "chart" | "handshake";
  tone: "pink" | "green" | "blue" | "amber";
}

export interface OfficeLocation {
  id: string;
  city: string;
  type: "Head Office" | "Experience Centre";
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
  mapUrl: string;
}

export interface PresenceStat {
  id: string;
  value?: string;
  title: string;
  subtitle: string;
  icon: "building" | "users" | "handshake" | "pin";
}

export interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  image: string;
  duration: string;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
  isWide?: boolean;
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "search" | "expert" | "visit" | "loan" | "book" | "support";
  image: string;
  layout: "image-left" | "image-right";
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "clipboard" | "handshake" | "trophy";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
