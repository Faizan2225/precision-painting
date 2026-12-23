/**
 * Single source of truth for the client's business facts.
 * Every value here comes from business-info.md: never add facts that are not there.
 */
export const BUSINESS = {
  name: "Precision Painting and Handyman Services LLC",
  /** Shorter form for tight spots (hero heading, page titles). */
  shortName: "Precision Painting & Handyman Services",
  tagline: "Your Home, Our Precision!",
  description:
    "Interior, exterior and commercial painting plus handyman services across Fort Myers, Cape Coral and Southwest Florida. Licensed & insured, free estimates, and a 5-year warranty.",
  phone: {
    display: "(239) 744-8566",
    e164: "+12397448566",
  },
  /** Shown on the site and used as the inbox for website forms (FormSubmit). */
  email: "precisionpaintingfmb@gmail.com" as string,
  gmbUrl:
    "https://www.google.com/maps/place/Precision+painting+and+handyman+services+LLC/data=!4m2!3m1!1s0x0:0x41b1175e3a35c7af?sa=X&ved=1t:2428&hl=en&ictx=111",
  regionLabel: "Fort Myers, Cape Coral & Southwest Florida",
  state: "FL",
  /** Domain not confirmed yet: set NEXT_PUBLIC_SITE_URL in production. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  stats: [
    { value: 25, suffix: "+", label: "Years of experience" },
    { value: 700, suffix: "+", label: "Projects completed" },
    { value: 100, suffix: "+", label: "5-star reviews" },
    { value: 5, suffix: "-yr", label: "Warranty" },
  ],
  trustPoints: ["Licensed & Insured", "Free Estimates", "5-Year Warranty"],
} as const;

export const telHref = `tel:${BUSINESS.phone.e164}`;
export const mailHref = BUSINESS.email ? `mailto:${BUSINESS.email}` : "";
