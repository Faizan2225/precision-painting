import { IMAGES, type Photo } from "./images";
import type { Faq } from "./services";

/** "Why Precision" points: built from the client's business card and stats. */
export const WHY_POINTS = [
  { icon: "shield", title: "5-Year Warranty", text: "We stand behind our work. If our workmanship fails, we come back and make it right." },
  { icon: "award", title: "25+ Years of Experience", text: "Decades of painting homes and businesses, with 700+ projects completed." },
  { icon: "badge", title: "Licensed & Insured", text: "Professional, protected work on every job, big or small." },
  { icon: "calendar", title: "Free Estimates", text: "We visit, listen, measure and give you a clear quote at no cost." },
  { icon: "hammer", title: "Painting + Handyman", text: "Drywall repairs, trim, baseboards, doors and general home repairs from the same crew." },
  { icon: "heart", title: "Dependable & Professional", text: "Quality work, reliable service, done right." },
] as const;

export const PROCESS_STEPS = [
  { num: "01", icon: "phone", title: "Free Consultation", text: "Call or send the form. We set up a visit at a time that works for you." },
  { num: "02", icon: "ruler", title: "Clear Estimate", text: "We look at the surfaces, measure and give you a straightforward quote." },
  { num: "03", icon: "palette", title: "Color & Planning", text: "Lock in your colors and finishes, and get a schedule for the work." },
  { num: "04", icon: "brush", title: "Prep & Paint", text: "We protect your property, prep every surface and apply quality coatings." },
  { num: "05", icon: "check", title: "Walkthrough & Warranty", text: "We walk the job with you, clean up and back the work with our 5-year warranty." },
] as const;

export interface PricingTier {
  name: string;
  price: string;
  unit: string;
  tagline: string;
  features: string[];
  popular?: boolean;
}

/**
 * Only the dark (popular) column's price comes from the client: "3 Bedroom", from $7,500.
 * The other two columns stay quote-based until the client gives prices.
 */
export const PRICING: PricingTier[] = [
  {
    name: "Single Room",
    price: "Free",
    unit: "estimate",
    tagline: "An accent wall, bedroom, office or any one-room refresh.",
    features: [
      "Walls, ceiling & trim options",
      "Surface prep & spot repair",
      "Furniture moving & floor protection",
      "Clean-up every day",
      "5-year warranty",
    ],
  },
  {
    name: "Whole Home",
    price: "$7,500",
    unit: "starting",
    tagline: "3 Bedroom home",
    features: [
      "All rooms, ceilings & trim",
      "Drywall patching & prep",
      "Furniture moving & floor protection",
      "Doors & baseboards",
      "Licensed & insured crew",
      "5-year warranty",
    ],
    popular: true,
  },
  {
    name: "Commercial",
    price: "Custom",
    unit: "quote",
    tagline: "Offices, retail, rentals and HOA properties.",
    features: [
      "Interior & exterior",
      "Scheduling around your hours",
      "Painting + handyman repairs",
      "Rental turnovers",
      "Licensed & insured",
    ],
  },
];

export const HOME_FAQS: Faq[] = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. Every estimate is free and comes with no obligation. Call (239) 744-8566 or fill out the form and we'll schedule a visit.",
  },
  {
    question: "Is your work under warranty?",
    answer: "Yes. Our work comes with a 5-year warranty.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes, we are licensed and insured.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Fort Myers, Cape Coral, Estero, Cypress Lake, Fort Myers Beach, Cypress Cove, San Carlos Park, Iona and Naples.",
  },
  {
    question: "Do you do handyman work as well as painting?",
    answer:
      "Yes. We handle drywall repairs and patching, trim, baseboards and doors, pressure washing and general home repairs.",
  },
  {
    question: "How do I prepare before you arrive?",
    answer:
      "Very little. Remove fragile items and wall decor. We take care of furniture moving, floor protection, prep and clean-up.",
  },
];

export type PortfolioCategory = "Interior" | "Exterior" | "Garage";

export const PORTFOLIO_FILTERS: ("All" | PortfolioCategory)[] = ["All", "Interior", "Exterior", "Garage"];

export interface PortfolioItem {
  title: string;
  category: PortfolioCategory;
  location: string;
  image: Photo;
}

/** The client's own project photos. Filters match the work they have photos of. */
export const PORTFOLIO: PortfolioItem[] = [
  { title: "Open-Plan Living Area", category: "Interior", location: "Interior Painting", image: IMAGES.openPlanLiving },
  { title: "Pool Deck Railings", category: "Exterior", location: "Railing Painting", image: IMAGES.poolDeckRailings },
  { title: "Two-Car Garage", category: "Garage", location: "Garage Walls & Floor", image: IMAGES.garageDoorWall },
  { title: "Kitchen & Great Room", category: "Interior", location: "Kitchen Painting", image: IMAGES.kitchenIsland },
  { title: "Stucco Home Exterior", category: "Exterior", location: "Exterior Painting", image: IMAGES.stuccoExterior },
  { title: "Bedroom Repaint", category: "Interior", location: "Interior Painting", image: IMAGES.bedroomTrayCeiling },
  { title: "Garage Floor Coating", category: "Garage", location: "Garage Floor Painting", image: IMAGES.garageBlockWalls },
  { title: "Waterfront Lanai Railings", category: "Exterior", location: "Railing Painting", image: IMAGES.lanaiRailings },
  { title: "Closets & Trim", category: "Interior", location: "Interior Painting", image: IMAGES.hallwayCloset },
];

export interface Review {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

/**
 * Real customer reviews only (from the Google Business Profile, with the owner's OK).
 * While empty, the testimonials section links to the Google reviews instead.
 */
export const REVIEWS: Review[] = [];
