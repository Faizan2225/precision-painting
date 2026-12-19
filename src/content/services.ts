import { IMAGES, type Photo } from "./images";

export type ServiceIcon =
  | "paint-roller"
  | "house"
  | "building"
  | "briefcase"
  | "fence"
  | "warehouse"
  | "cooking-pot"
  | "car"
  | "columns";

export interface Faq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  name: string;
  icon: ServiceIcon;
  /** Page hero and service card. */
  image: Photo;
  /** The detail section beside the body copy. */
  detailImage: Photo;
  /** One line for cards. */
  cardText: string;
  /** Four short bullets for cards. */
  features: [string, string, string, string];
  metaDescription: string;
  intro: string;
  body: string[];
  benefits: { title: string; text: string }[];
  faqs: Faq[];
  /** Shown in the home page "What We Do" grid. */
  featured: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: "painting",
    name: "Painting",
    icon: "paint-roller",
    image: IMAGES.openPlanLiving,
    detailImage: IMAGES.paintingInProgress,
    cardText:
      "Complete painting for homes and businesses, inside and out, from one careful local crew.",
    features: ["Interior & exterior", "Residential & commercial", "Prep done right", "5-year warranty"],
    metaDescription:
      "Professional painting in Fort Myers, Cape Coral and Southwest Florida. Interior, exterior and commercial painting with free estimates and a 5-year warranty.",
    intro:
      "Whatever needs a fresh coat, we paint it: living rooms and bedrooms, stucco exteriors, offices, fences, sheds, kitchens, garage floors and railings.",
    body: [
      "Every painting job starts the same way: a free estimate, a clear quote, and a plan for prep. We fill and sand, caulk gaps, clean surfaces and prime where it is needed, because that is the work that makes paint stick and last in the Florida heat and humidity.",
      "With 25+ years of experience and 700+ completed projects, we know which coatings hold up on stucco, wood, metal and concrete, and how to keep your home or business clean and protected while we work.",
    ],
    benefits: [
      { title: "One crew for everything", text: "Interior, exterior, commercial and specialty surfaces handled by the same team." },
      { title: "Prep before paint", text: "Patching, sanding, caulking and priming so the finish looks right and lasts." },
      { title: "Licensed & insured", text: "Peace of mind on every job, large or small." },
      { title: "5-year warranty", text: "We stand behind our work long after the last coat dries." },
    ],
    faqs: [
      {
        question: "What kinds of painting do you do?",
        answer:
          "Interior, exterior and commercial painting, plus fences, sheds, kitchens and cabinets, garage floors and railings. If it can be painted, ask us.",
      },
      {
        question: "Do you give free estimates?",
        answer: "Yes. Call (239) 744-8566 or send the form and we'll set up a free estimate.",
      },
      {
        question: "Is your work covered by a warranty?",
        answer: "Yes, our painting work comes with a 5-year warranty.",
      },
    ],
    featured: false,
  },
  {
    slug: "interior-painting",
    name: "Interior Painting",
    icon: "house",
    image: IMAGES.bedroomTrayCeiling,
    detailImage: IMAGES.hallwayCloset,
    cardText:
      "Living rooms, bedrooms, ceilings, trim and doors: clean lines and smooth finishes in every room.",
    features: ["Walls & ceilings", "Trim, doors & baseboards", "Drywall patching", "Furniture & floor protection"],
    metaDescription:
      "Interior painting in Fort Myers and Cape Coral. Walls, ceilings, trim, doors and drywall repair with clean lines, free estimates and a 5-year warranty.",
    intro:
      "Fresh interior paint changes how a home feels. We repaint single rooms or whole houses with crisp cut lines, even coverage and a clean jobsite at the end of every day.",
    body: [
      "Before any color goes on, we move and cover furniture, protect floors, patch nail holes and drywall dings, sand and caulk. Ceilings, walls, trim, doors and baseboards each get the right sheen so the room looks finished, not just painted.",
      "Because we also do handyman work, small repairs like drywall patches and trim fixes are handled by the same crew, so you don't need to schedule a second contractor.",
    ],
    benefits: [
      { title: "Clean cut lines", text: "Sharp edges where walls meet ceilings, trim and each other." },
      { title: "Drywall repair included in the plan", text: "Holes, cracks and dings fixed before painting starts." },
      { title: "Protected home", text: "Furniture covered, floors masked, rooms left tidy." },
      { title: "5-year warranty", text: "Peeling or flaking from our workmanship? We come back." },
    ],
    faqs: [
      {
        question: "Do I need to move my furniture?",
        answer:
          "Just remove fragile items and wall decor. We move and cover furniture and protect your floors.",
      },
      {
        question: "Can you repair drywall before painting?",
        answer:
          "Yes. Drywall repairs and patching are part of our handyman services, so we fix damage before we paint.",
      },
      {
        question: "Do you paint ceilings, trim and doors too?",
        answer: "Yes: walls, ceilings, trim, baseboards and doors can all be included in your quote.",
      },
    ],
    featured: true,
  },
  {
    slug: "exterior-painting",
    name: "Exterior Painting",
    icon: "building",
    image: IMAGES.stuccoExterior,
    detailImage: IMAGES.windowSill,
    cardText:
      "Coatings made for Florida sun, rain and humidity that protect your home and boost its curb appeal.",
    features: ["Pressure washing & prep", "Stucco, siding & trim", "Caulking & sealing", "5-year warranty"],
    metaDescription:
      "Exterior house painting in Fort Myers, Cape Coral and Naples. Pressure washing, stucco and trim painting built for Florida weather. Free estimates.",
    intro:
      "Southwest Florida is hard on paint: strong sun, summer storms, humidity and salt air. A proper exterior repaint protects your stucco and trim while making the house look new again.",
    body: [
      "We start with pressure washing to remove dirt, mildew and chalky old paint, then scrape, patch cracks in stucco, caulk joints and prime bare spots. Only then do we apply exterior coatings chosen to stand up to the local climate.",
      "Walls, fascia, soffits, trim, doors, garage doors and shutters can all be included. We protect landscaping, walkways and windows while we work.",
    ],
    benefits: [
      { title: "Built for Florida weather", text: "Exterior coatings suited to sun, rain and humidity." },
      { title: "Thorough prep", text: "Pressure washing, crack repair, caulking and priming first." },
      { title: "Curb appeal", text: "A crisp, even finish on walls, trim and doors." },
      { title: "5-year warranty", text: "Protection that lasts, backed in writing." },
    ],
    faqs: [
      {
        question: "Do you pressure wash before painting?",
        answer: "Yes. Pressure washing is part of our exterior prep so the new paint bonds properly.",
      },
      {
        question: "Can you paint stucco?",
        answer: "Yes. We repair cracks, prime where needed and paint stucco homes throughout the area.",
      },
      {
        question: "Do I need to be home while you paint the outside?",
        answer: "No. We just need access to the exterior and a water source for washing.",
      },
    ],
    featured: true,
  },
  {
    slug: "commercial-painting",
    name: "Commercial Painting",
    icon: "briefcase",
    image: IMAGES.stockCommercial,
    detailImage: IMAGES.stockCommercial,
    cardText:
      "Offices, retail stores and rental properties painted with minimal disruption to your business.",
    features: ["Offices & retail", "Rental & HOA properties", "Flexible scheduling", "Interior & exterior"],
    metaDescription:
      "Commercial painting in Fort Myers and Cape Coral for offices, retail, rentals and HOA properties. Flexible scheduling, licensed & insured, free estimates.",
    intro:
      "Your building is part of your brand. We repaint offices, storefronts, rental units and common areas so they look professional, with a schedule that works around your business.",
    body: [
      "We plan commercial jobs around your hours, work in sections to keep spaces usable, and keep the site clean and safe for staff and customers. Interiors, exteriors, doors, railings and trim can all be handled in one project.",
      "Property managers and landlords use us for turnovers and touch-ups too: one call for painting plus handyman fixes keeps units ready to rent.",
    ],
    benefits: [
      { title: "Work around your hours", text: "Scheduling planned to keep your doors open." },
      { title: "Painting + handyman", text: "Repairs and repaints from one licensed, insured team." },
      { title: "Clean, safe jobsite", text: "Areas protected and tidied for staff and customers." },
      { title: "Residential & commercial", text: "25+ years of painting experience behind every job." },
    ],
    faqs: [
      {
        question: "Can you work outside business hours?",
        answer: "Tell us your hours and we'll plan the schedule around them as much as possible.",
      },
      {
        question: "Do you paint rental units between tenants?",
        answer: "Yes. We repaint units and handle small repairs so they're ready for the next tenant.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes, we are licensed and insured.",
      },
    ],
    featured: true,
  },
  {
    slug: "fence-painting",
    name: "Fence Painting",
    icon: "fence",
    image: IMAGES.stockFence,
    detailImage: IMAGES.stockFence,
    cardText: "Wood and metal fences cleaned, prepped and painted or stained to look sharp and last.",
    features: ["Wood & metal fences", "Cleaning & sanding", "Rust treatment", "Even, drip-free coats"],
    metaDescription:
      "Fence painting and staining in Fort Myers, Cape Coral and Estero. Wood and metal fences cleaned, prepped and painted. Free estimates.",
    intro:
      "A faded, peeling fence drags down the whole yard. We bring wood and metal fences back to life with proper cleaning, prep and a coating that protects them from sun and rain.",
    body: [
      "Wood fences get washed, sanded and spot-primed; metal fences get scraped and rust-treated before painting. We cover both sides and every picket, rail and post, and protect your plants, pavers and lawn along the way.",
      "Not sure whether to paint or stain? We'll walk you through the options for your fence material and the look you want.",
    ],
    benefits: [
      { title: "Every picket covered", text: "Both sides, posts and rails, with even coverage." },
      { title: "Right prep for the material", text: "Sanding for wood, rust treatment for metal." },
      { title: "Yard protected", text: "Plants, grass and hardscape covered while we work." },
      { title: "Longer fence life", text: "A sealed fence resists sun, moisture and rot." },
    ],
    faqs: [
      {
        question: "Do you paint both sides of the fence?",
        answer: "Yes, when both sides are accessible. We'll confirm access during your free estimate.",
      },
      {
        question: "Can you paint metal and aluminum fences?",
        answer: "Yes. We clean and treat rust before applying a coating made for metal.",
      },
      {
        question: "Paint or stain: which is better?",
        answer: "It depends on the wood and the look you want. We'll recommend the best option at your estimate.",
      },
    ],
    featured: true,
  },
  {
    slug: "shed-painting",
    name: "Shed Painting",
    icon: "warehouse",
    image: IMAGES.stockShed,
    detailImage: IMAGES.stockShed,
    cardText: "Backyard sheds repainted to match your home and protected against Florida weather.",
    features: ["Siding, doors & trim", "Wood repair & prep", "Color-match to your home", "Weather-ready coatings"],
    metaDescription:
      "Shed painting in Fort Myers and Cape Coral. Siding, doors and trim prepped and painted to match your home and resist Florida weather.",
    intro:
      "A shed takes the same sun and rain as your house but usually gets less care. We repaint sheds so they match your home and stay protected for years.",
    body: [
      "We wash the shed, scrape loose paint, repair small areas of damaged wood, caulk seams and prime raw spots. Then we paint siding, doors and trim, matching your home's colors if you like.",
      "Our handyman services mean we can also fix sticking doors, loose trim or worn hardware during the same visit.",
    ],
    benefits: [
      { title: "Matches your home", text: "Colors coordinated with your house and trim." },
      { title: "Repairs first", text: "Small wood repairs and caulking before painting." },
      { title: "Weather protection", text: "Coatings that keep moisture out of the wood." },
      { title: "Quick turnaround", text: "Most sheds are a small, fast project." },
    ],
    faqs: [
      {
        question: "Can you match my house colors?",
        answer: "Yes. We can match your home's body and trim colors so the shed fits in.",
      },
      {
        question: "My shed has some rotten wood. Can you fix it?",
        answer: "Small repairs are part of our handyman services. We'll look at it during your free estimate.",
      },
      {
        question: "Do you paint metal sheds?",
        answer: "Yes. Metal sheds are cleaned and rust-treated before we paint.",
      },
    ],
    featured: true,
  },
  {
    slug: "kitchen-painting",
    name: "Kitchen Painting",
    icon: "cooking-pot",
    image: IMAGES.kitchenIsland,
    detailImage: IMAGES.kitchenDining,
    cardText: "Kitchen walls and cabinets refreshed with durable, easy-to-clean finishes.",
    features: ["Cabinets & walls", "Degreasing & sanding", "Durable, washable finish", "Hardware removed & refitted"],
    metaDescription:
      "Kitchen and cabinet painting in Fort Myers, Cape Coral and Naples. Durable, washable finishes that refresh your kitchen without a full remodel.",
    intro:
      "Painting is one of the most affordable ways to transform a kitchen. New colors on the walls and cabinets can make the whole room feel brand new, without the cost of a remodel.",
    body: [
      "Kitchens need extra prep: we degrease surfaces, remove doors and hardware, sand, prime and then apply a durable finish that stands up to cooking, cleaning and daily use.",
      "We protect counters, appliances and floors throughout, and reinstall doors and hardware so everything lines up when we're done.",
    ],
    benefits: [
      { title: "Remodel look, smaller budget", text: "Fresh cabinets and walls without replacing them." },
      { title: "Kitchen-grade prep", text: "Degreasing and sanding so paint bonds properly." },
      { title: "Washable finish", text: "Holds up to cooking, wiping and everyday wear." },
      { title: "Counters & appliances protected", text: "Everything covered while we work." },
    ],
    faqs: [
      {
        question: "Can you paint kitchen cabinets?",
        answer: "Yes. We clean, sand and prime cabinets before painting them with a durable finish.",
      },
      {
        question: "Can I use my kitchen during the project?",
        answer: "We'll plan the work so the kitchen is out of action for as little time as possible.",
      },
      {
        question: "Do you replace cabinet hardware?",
        answer: "We remove and reinstall your hardware, and can install new hardware you choose.",
      },
    ],
    featured: true,
  },
  {
    slug: "garage-floor-painting",
    name: "Garage Floor Painting",
    icon: "car",
    image: IMAGES.garageFloor,
    detailImage: IMAGES.garageDoorWall,
    cardText: "Stained, cracked concrete turned into a clean, durable floor that's easy to sweep and wash.",
    features: ["Concrete cleaning & prep", "Crack filling", "Durable floor coating", "Easy-clean surface"],
    metaDescription:
      "Garage floor painting and coating in Fort Myers and Cape Coral. Concrete cleaned, repaired and coated for a durable, easy-clean floor.",
    intro:
      "Oil stains, dust and cracked concrete make a garage feel neglected. A coated floor looks finished, resists stains and is much easier to keep clean.",
    body: [
      "Concrete prep is everything. We clean and degrease the slab, fill cracks and prepare the surface so the coating bonds instead of peeling under hot tires.",
      "Then we apply a floor coating made for garages, giving you a clean, even surface that brightens the space and stands up to daily parking.",
    ],
    benefits: [
      { title: "Proper concrete prep", text: "Degreasing and crack filling before coating." },
      { title: "Stain resistance", text: "Oil and dirt wipe up instead of soaking in." },
      { title: "Brighter garage", text: "A finished floor makes the space feel bigger and cleaner." },
      { title: "Built for cars", text: "A coating made for garage traffic." },
    ],
    faqs: [
      {
        question: "Do I need to empty my garage?",
        answer: "Yes, the floor needs to be clear. We'll give you the timeline so you can plan.",
      },
      {
        question: "How soon can I park on it?",
        answer: "It depends on the coating and weather. We'll tell you the exact cure time before we start.",
      },
      {
        question: "Can you fix cracks first?",
        answer: "Yes. Crack filling is part of our garage floor prep.",
      },
    ],
    featured: true,
  },
  {
    slug: "railing-painting",
    name: "Railing Painting",
    icon: "columns",
    image: IMAGES.poolDeckRailings,
    detailImage: IMAGES.railingCorner,
    cardText: "Porch, stair, balcony and lanai railings repainted with rust-resistant, smooth finishes.",
    features: ["Metal & wood railings", "Rust removal & priming", "Smooth, even coats", "Indoor & outdoor"],
    metaDescription:
      "Railing painting in Fort Myers, Cape Coral and Fort Myers Beach. Metal and wood railings cleaned, rust-treated and repainted. Free estimates.",
    intro:
      "Railings get touched every day and take a beating from salt air and sun. We repaint stair, porch, balcony and lanai railings so they look clean and stay protected.",
    body: [
      "Metal railings are scraped, sanded and treated for rust, then primed and painted. Wood railings are sanded smooth, repaired where needed and coated for durability.",
      "Every spindle and bracket gets attention, and we protect the floors, steps and walls around the railing while we work.",
    ],
    benefits: [
      { title: "Rust treated, not covered up", text: "Corrosion removed and primed before painting." },
      { title: "Every spindle", text: "Careful, even coats on every baluster and post." },
      { title: "Inside or outside", text: "Staircases, balconies, porches and lanais." },
      { title: "Coastal-ready", text: "Finishes suited to salt air and humidity." },
    ],
    faqs: [
      {
        question: "Can you paint rusty metal railings?",
        answer: "Yes. We remove loose rust, treat and prime the metal, then paint it.",
      },
      {
        question: "Do you paint interior stair railings?",
        answer: "Yes, indoor and outdoor railings in wood or metal.",
      },
      {
        question: "Can you repair a loose railing?",
        answer: "Ask us about it during your free estimate. Small repairs are part of our handyman services.",
      },
    ],
    featured: true,
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const FEATURED_SERVICES = SERVICES.filter((s) => s.featured);
