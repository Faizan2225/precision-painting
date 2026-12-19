import type { Metadata } from "next";
import PageHero from "@/components/inner/PageHero";
import LinkGrid from "@/components/inner/LinkGrid";
import Process from "@/components/home/Process";
import Contact from "@/components/home/Contact";
import BusinessName from "@/components/BusinessName";
import JsonLd from "@/components/JsonLd";
import { AREAS } from "@/content/areas";
import { IMAGES } from "@/content/images";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Areas: Fort Myers, Cape Coral, Naples & More",
  description:
    "Painting and handyman services in Fort Myers, Cape Coral, Estero, Cypress Lake, Fort Myers Beach, Cypress Cove, San Carlos Park, Iona and Naples, FL.",
  alternates: { canonical: "/service-areas" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Service Areas", path: "/service-areas" },
];

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Service Areas"
        title={
          <>
            Serving <em className="not-italic text-brand-600">Southwest Florida</em>
          </>
        }
        image={IMAGES.stuccoExterior}
      >
        <BusinessName className="font-semibold text-ink-800" /> serves the greater Fort Myers and
        Cape Coral area, from Fort Myers Beach to Naples.
      </PageHero>

      <LinkGrid
        id="areas"
        eyebrow="Where We Work"
        title="Find your area"
        intro="Pick your city to see the services we offer there."
        items={AREAS.map((a) => ({ title: `${a.name}, FL`, text: a.intro, href: `/service-areas/${a.slug}` }))}
      />

      <Process />
      <Contact />
    </>
  );
}
