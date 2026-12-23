import type { Metadata } from "next";
import PageHero from "@/components/inner/PageHero";
import ServiceCard from "@/components/home/ServiceCard";
import Eyebrow from "@/components/Eyebrow";
import Process from "@/components/home/Process";
import Contact from "@/components/home/Contact";
import BusinessName from "@/components/BusinessName";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/content/services";
import { IMAGES } from "@/content/images";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Painting Services in Fort Myers & Cape Coral, FL",
  description:
    "Interior, exterior, commercial, fence & railing, shed, kitchen and garage floor painting across Fort Myers, Cape Coral and Southwest Florida. Free estimates.",
  alternates: { canonical: "/services" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="What We Do"
        title={
          <>
            Painting services for <em className="not-italic text-brand-600">every surface</em>
          </>
        }
        image={IMAGES.kitchenDining}
      >
        <BusinessName className="font-semibold text-ink-800" /> paints homes and businesses inside
        and out, plus fences, sheds, kitchens, garage floors and railings.
      </PageHero>

      <section id="services" className="bg-ink-50 py-24 sm:py-28">
        <div className="container-wide">
          <div className="max-w-2xl">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="reveal section-title mt-4" data-delay="1">
              Craftsmanship for every surface
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 gap-6 lg:gap-7">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={(i % 2) + 1} />
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Contact />
    </>
  );
}
