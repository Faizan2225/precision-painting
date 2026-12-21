import { BUSINESS } from "@/content/business";
import { AREAS, type Area } from "@/content/areas";
import { SERVICES, type Faq, type Service } from "@/content/services";

const abs = (path: string) => new URL(path, BUSINESS.siteUrl).toString();
const BUSINESS_ID = abs("/#business");

const city = (area: Area) => ({
  "@type": "City",
  name: `${area.name}, ${BUSINESS.state}`,
});

/** Sitewide LocalBusiness (HousePainter) entity. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    description: BUSINESS.description,
    slogan: BUSINESS.tagline,
    url: abs("/"),
    telephone: BUSINESS.phone.e164,
    ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
    image: abs("/images/general/business-card.jpg"),
    logo: abs("/images/general/logo.png"),
    hasMap: BUSINESS.gmbUrl,
    sameAs: [BUSINESS.gmbUrl],
    areaServed: AREAS.map(city),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Painting services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: abs(`/services/${s.slug}`) },
      })),
    },
  };
}

export function serviceSchema(service: Service, area?: Area) {
  const path = area ? `/service-areas/${area.slug}` : `/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area ? `${service.name} in ${area.name}, ${BUSINESS.state}` : service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: abs(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: area ? city(area) : AREAS.map(city),
  };
}

/** Area pages: the painting services offered in one city. */
export function areaServiceSchema(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Painting & Handyman Services in ${area.name}, ${BUSINESS.state}`,
    serviceType: "House Painting",
    description: area.metaDescription,
    url: abs(`/service-areas/${area.slug}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: city(area),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Services in ${area.name}`,
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
