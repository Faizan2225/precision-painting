import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/inner/PageHero";
import DetailSection from "@/components/inner/DetailSection";
import LinkGrid from "@/components/inner/LinkGrid";
import Process from "@/components/home/Process";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import BusinessName from "@/components/BusinessName";
import JsonLd from "@/components/JsonLd";
import { SERVICES, getService } from "@/content/services";
import { AREAS } from "@/content/areas";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await props.params).slug);
  if (!service) return {};
  return {
    title: `${service.name} in Fort Myers & Cape Coral, FL`,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const service = getService((await props.params).slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.slug}` },
  ];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(service.faqs)} />

      <PageHero
        crumbs={crumbs}
        eyebrow="Our Services"
        title={
          <>
            {service.name} in <em className="not-italic text-brand-600">Fort Myers</em> &amp; Cape Coral
          </>
        }
        image={service.image}
      >
        {service.intro}
      </PageHero>

      <DetailSection
        eyebrow={service.name}
        title={`${service.name}, done with precision`}
        paragraphs={[
          <>
            <BusinessName className="font-semibold text-ink-800" /> {service.body[0]}
          </>,
          ...service.body.slice(1),
        ]}
        benefits={service.benefits}
        image={service.detailImage}
        badge={{ value: "25+", label: "Years of experience" }}
      />

      <LinkGrid
        id="areas"
        eyebrow="Service Areas"
        title={`${service.name} near you`}
        intro={`We offer ${service.name.toLowerCase()} across Southwest Florida. Choose your area to learn more.`}
        items={AREAS.map((a) => ({
          title: `${a.name}, FL`,
          text: a.county,
          href: `/service-areas/${a.slug}`,
        }))}
      />

      <Process />
      <Faq faqs={service.faqs} title={`${service.name} questions`} />

      <LinkGrid
        id="more-services"
        eyebrow="More Services"
        title="Other ways we can help"
        background="bg-white"
        items={otherServices.map((s) => ({
          title: s.name,
          text: s.cardText,
          href: `/services/${s.slug}`,
          icon: s.icon,
        }))}
      />

      <Contact title={`Ready for ${service.name.toLowerCase()}?`} defaultService={service.name} />
    </>
  );
}
