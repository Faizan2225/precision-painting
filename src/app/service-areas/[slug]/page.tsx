import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/inner/PageHero";
import DetailSection from "@/components/inner/DetailSection";
import ServiceCard from "@/components/home/ServiceCard";
import Process from "@/components/home/Process";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import LinkGrid from "@/components/inner/LinkGrid";
import Eyebrow from "@/components/Eyebrow";
import BusinessName from "@/components/BusinessName";
import JsonLd from "@/components/JsonLd";
import { AREAS, getArea } from "@/content/areas";
import { SERVICES } from "@/content/services";
import { areaServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const area = getArea((await props.params).slug);
  if (!area) return {};
  return {
    title: `Painting & Handyman Services in ${area.name}, FL`,
    description: area.metaDescription,
    alternates: { canonical: `/service-areas/${area.slug}` },
  };
}

export default async function AreaPage(props: PageProps<"/service-areas/[slug]">) {
  const area = getArea((await props.params).slug);
  if (!area) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas" },
    { name: `${area.name}, FL`, path: `/service-areas/${area.slug}` },
  ];
  // Focus services first, then the rest.
  const services = [
    ...area.focusServices.flatMap((slug) => SERVICES.filter((s) => s.slug === slug)),
    ...SERVICES.filter((s) => !area.focusServices.includes(s.slug) && s.slug !== "painting"),
  ];
  const nearby = AREAS.filter((a) => a.slug !== area.slug);
  const lead = services[0] ?? SERVICES[0];

  return (
    <>
      <JsonLd data={areaServiceSchema(area)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(area.faqs)} />

      <PageHero
        crumbs={crumbs}
        eyebrow={`${area.name}, Florida`}
        title={
          <>
            Painting &amp; handyman services in <em className="not-italic text-brand-600">{area.name}</em>
          </>
        }
        image={lead.image}
      >
        {area.intro}
      </PageHero>

      <DetailSection
        eyebrow={`Serving ${area.name}`}
        title={`Your local painters in ${area.name}`}
        paragraphs={[
          <>
            <BusinessName className="font-semibold text-ink-800" /> serves homeowners and businesses
            in {area.name} and across {area.county}. {area.body[0]}
          </>,
          ...area.body.slice(1),
        ]}
        benefits={[
          { title: "Licensed & insured", text: "Professional, protected work on every job." },
          { title: "Free estimates", text: `On-site estimates anywhere in ${area.name}.` },
          { title: "25+ years of experience", text: "700+ projects completed across the region." },
          { title: "5-year warranty", text: "We stand behind our work." },
        ]}
        image={lead.detailImage}
        badge={{ value: "700+", label: "Projects completed" }}
      />

      <section id="services" className="bg-ink-50 py-24 sm:py-28">
        <div className="container-wide">
          <div className="max-w-2xl">
            <Eyebrow>{`Services in ${area.name}`}</Eyebrow>
            <h2 className="reveal section-title mt-4" data-delay="1">
              What we do in {area.name}
            </h2>
            <p className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
              Every service below is available to {area.name} homes and businesses, with a free
              estimate and our 5-year warranty.
            </p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 gap-6 lg:gap-7">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={(i % 2) + 1} />
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Faq faqs={area.faqs} title={`Painting in ${area.name}: your questions`} />

      <LinkGrid
        id="nearby"
        eyebrow="Nearby Areas"
        title="We also serve"
        background="bg-white"
        items={nearby.map((a) => ({ title: `${a.name}, FL`, text: a.county, href: `/service-areas/${a.slug}` }))}
      />

      <Contact title={`Get a free estimate in ${area.name}`} />
    </>
  );
}
