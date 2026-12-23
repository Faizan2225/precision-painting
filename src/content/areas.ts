import type { Faq } from "./services";

export interface Area {
  slug: string;
  name: string;
  county: string;
  metaDescription: string;
  intro: string;
  body: string[];
  /** Services to highlight first on this area page (slugs). */
  focusServices: string[];
  faqs: Faq[];
}

export const AREAS: Area[] = [
  {
    slug: "fort-myers-fl",
    name: "Fort Myers",
    county: "Lee County",
    metaDescription:
      "Painting and handyman services in Fort Myers, FL. Interior, exterior and commercial painting with free estimates, licensed & insured, 5-year warranty.",
    intro:
      "Fort Myers is home base. From older homes near downtown to newer neighborhoods off the main corridors, we paint interiors, exteriors and businesses all over the city.",
    body: [
      "Fort Myers homes face strong sun, heavy summer rain and constant humidity, so exterior prep matters: pressure washing, crack repair and caulking come before any paint. Inside, we refresh rooms, kitchens and trim with clean lines and careful protection of your home.",
      "Local businesses and property managers call us for repaints and handyman fixes alike, so units, offices and storefronts stay looking sharp.",
    ],
    focusServices: ["exterior-painting", "interior-painting", "commercial-painting"],
    faqs: [
      {
        question: "Do you offer free estimates in Fort Myers?",
        answer: "Yes. Call (239) 744-8566 or use the form to book a free estimate anywhere in Fort Myers.",
      },
      {
        question: "Do you paint businesses in Fort Myers too?",
        answer: "Yes. We paint offices, retail spaces and rental properties as well as homes.",
      },
    ],
  },
  {
    slug: "cape-coral-fl",
    name: "Cape Coral",
    county: "Lee County",
    metaDescription:
      "House painting in Cape Coral, FL. Exterior and interior painting, fences, railings and lanais. Free estimates, licensed & insured, 5-year warranty.",
    intro:
      "Cape Coral's canal-front homes and bright stucco exteriors deserve paint that holds up to sun and water. We paint homes across the Cape, from the south end to the north side.",
    body: [
      "Waterfront living means more moisture and salt in the air, which is tough on paint and metal. We pressure wash, treat rust on railings and fences, seal cracks in stucco and use coatings suited to the conditions.",
      "Inside, we handle full repaints, accent walls, kitchens and trim, and our handyman services cover the small repairs you've been putting off.",
    ],
    focusServices: ["exterior-painting", "fence-railing-painting", "interior-painting"],
    faqs: [
      {
        question: "Can you paint railings on my lanai or dock area?",
        answer: "Yes. We clean, rust-treat and repaint metal and wood railings.",
      },
      {
        question: "How do I get an estimate in Cape Coral?",
        answer: "Call (239) 744-8566 or send the form and we'll schedule a free visit.",
      },
    ],
  },
  {
    slug: "estero-fl",
    name: "Estero",
    county: "Lee County",
    metaDescription:
      "Painting services in Estero, FL. Interior, exterior, kitchen and garage floor painting with free estimates and a 5-year warranty.",
    intro:
      "Between Fort Myers and Bonita Springs, Estero has a mix of established communities and newer homes. We help homeowners keep them looking their best inside and out.",
    body: [
      "Many Estero homes sit in communities with color guidelines. We'll paint to your approved colors and keep the work neat and on schedule.",
      "Popular projects here include kitchen and cabinet refreshes, garage floor coatings and full interior repaints before a sale or after a move.",
    ],
    focusServices: ["interior-painting", "kitchen-painting", "garage-floor-painting"],
    faqs: [
      {
        question: "Can you paint to my community's approved colors?",
        answer: "Yes. Give us your approved color selections and we'll paint to them.",
      },
      {
        question: "Do you coat garage floors in Estero?",
        answer: "Yes. We clean, repair and coat garage floors throughout the area.",
      },
    ],
  },
  {
    slug: "cypress-lake-fl",
    name: "Cypress Lake",
    county: "Lee County",
    metaDescription:
      "Painting and handyman services in Cypress Lake, FL. Interior and exterior painting, fences and sheds. Free estimates, licensed & insured.",
    intro:
      "In Cypress Lake, many homes have been loved for decades. We help owners refresh them, from a single faded room to a full exterior repaint.",
    body: [
      "Older homes often need extra prep: patching drywall, repairing trim, scraping old paint and priming before the new color goes on. As a painting and handyman company, we handle the repairs and the paint in one project.",
      "Fences and sheds get the same care, with cleaning, repairs and coatings that keep the whole property looking cared for.",
    ],
    focusServices: ["interior-painting", "exterior-painting", "shed-painting"],
    faqs: [
      {
        question: "Can you fix drywall and trim before painting?",
        answer: "Yes. Repairs are part of our handyman services, so they're done before we paint.",
      },
      {
        question: "Do you serve all of Cypress Lake?",
        answer: "Yes. Call (239) 744-8566 to book a free estimate.",
      },
    ],
  },
  {
    slug: "fort-myers-beach-fl",
    name: "Fort Myers Beach",
    county: "Lee County",
    metaDescription:
      "Painting in Fort Myers Beach, FL. Exterior painting, railing painting and commercial repaints built for salt air. Free estimates.",
    intro:
      "On Fort Myers Beach, salt air, sand and sun wear paint down fast. We repaint homes, rentals and businesses with prep and coatings suited to life on the Gulf.",
    body: [
      "Metal railings, stair rails and exterior trim take the worst of the coastal weather. We remove rust, prime properly and repaint so they look clean and stay protected longer.",
      "Rental owners and beach businesses can count on us for repaints and handyman repairs that keep properties ready for guests and customers.",
    ],
    focusServices: ["exterior-painting", "fence-railing-painting", "commercial-painting"],
    faqs: [
      {
        question: "Do you paint vacation rentals on the beach?",
        answer: "Yes. We repaint rentals inside and out and can work around your booking calendar.",
      },
      {
        question: "Can you deal with rust on metal railings?",
        answer: "Yes. We remove loose rust, treat and prime the metal before painting.",
      },
    ],
  },
  {
    slug: "cypress-cove-fl",
    name: "Cypress Cove",
    county: "Lee County",
    metaDescription:
      "Painting and handyman services in Cypress Cove, Fort Myers. Interior painting, kitchens, railings and small repairs. Free estimates.",
    intro:
      "We serve residents in Cypress Cove with careful, respectful interior painting and handyman help, done with as little disruption as possible.",
    body: [
      "We protect floors and furniture, keep the work area tidy and explain exactly what will happen each day, so you always know what to expect.",
      "Kitchen refreshes, accent walls, railing touch-ups and small repairs are all common projects, and you'll deal with the same crew from estimate to final walkthrough.",
    ],
    focusServices: ["interior-painting", "kitchen-painting", "fence-railing-painting"],
    faqs: [
      {
        question: "Do you take on small jobs?",
        answer: "Yes. From one room or a railing to a whole home, call us for a free estimate.",
      },
      {
        question: "Will you protect my furniture and floors?",
        answer: "Yes. We move and cover furniture and protect floors before we start.",
      },
    ],
  },
  {
    slug: "san-carlos-park-fl",
    name: "San Carlos Park",
    county: "Lee County",
    metaDescription:
      "House painting in San Carlos Park, FL. Interior, exterior, fence and garage floor painting with free estimates and a 5-year warranty.",
    intro:
      "San Carlos Park homeowners call us for fresh exteriors, interior repaints, fences and garage floors that make the whole property feel new again.",
    body: [
      "Larger lots often mean more fence, more shed and more house to keep up. We handle all of it in one visit when you want, with prep matched to each surface: wood, stucco, metal or concrete.",
      "Every job comes with a clear quote up front and our 5-year warranty.",
    ],
    focusServices: ["exterior-painting", "fence-railing-painting", "garage-floor-painting"],
    faqs: [
      {
        question: "Can you paint my house, fence and shed together?",
        answer: "Yes. We can quote them together and do them in one project.",
      },
      {
        question: "Is there a warranty?",
        answer: "Yes, our work comes with a 5-year warranty.",
      },
    ],
  },
  {
    slug: "iona-fl",
    name: "Iona",
    county: "Lee County",
    metaDescription:
      "Painting services in Iona, FL. Exterior painting, railings and interior repaints made for the coastal climate. Free estimates.",
    intro:
      "Close to the water between Fort Myers and the islands, Iona homes need paint that handles humidity and salt air. We help them stay protected and looking sharp.",
    body: [
      "We wash, repair and prime exteriors before painting, and give railings, doors and trim extra attention because they wear first in coastal air.",
      "Inside, we repaint rooms, kitchens and trim with tidy, careful work and handle small repairs as part of the same job.",
    ],
    focusServices: ["exterior-painting", "fence-railing-painting", "interior-painting"],
    faqs: [
      {
        question: "Do you serve Iona and nearby areas?",
        answer: "Yes. Iona is part of our regular service area. Call (239) 744-8566 for a free estimate.",
      },
      {
        question: "Which paint holds up best near the water?",
        answer: "We'll recommend exterior coatings suited to humidity and salt air at your estimate.",
      },
    ],
  },
  {
    slug: "naples-fl",
    name: "Naples",
    county: "Collier County",
    metaDescription:
      "Painting services in Naples, FL. Interior, exterior, kitchen and commercial painting with free estimates, licensed & insured, 5-year warranty.",
    intro:
      "We bring the same careful prep and clean finishes to Naples homes and businesses, from full exterior repaints to detailed kitchen and interior work.",
    body: [
      "Naples homes are often finished to a high standard, and the paint should match. We take time on prep, cut lines and trim so the result looks right up close.",
      "Commercial clients in Naples use us for offices, storefronts and rental properties, with scheduling planned around business hours.",
    ],
    focusServices: ["interior-painting", "kitchen-painting", "commercial-painting"],
    faqs: [
      {
        question: "Do you travel to Naples?",
        answer: "Yes. Naples is part of our service area. Call (239) 744-8566 to book a free estimate.",
      },
      {
        question: "Can you work in communities with color rules?",
        answer: "Yes. We paint to your approved colors and keep the work neat and on schedule.",
      },
    ],
  },
];

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug);
