import Eyebrow from "../Eyebrow";
import ServiceCard from "./ServiceCard";
import { FEATURED_SERVICES } from "@/content/services";

export default function Services() {
  return (
    <section id="services" className="bg-ink-50 py-24 sm:py-28">
      <div className="container-wide">
        <div className="max-w-2xl">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            Craftsmanship for every surface
          </h2>
          <p className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
            From a single accent wall to a full commercial repaint, fences, sheds, kitchens, garage
            floors and railings, our crew brings the same attention to detail, because the
            difference between good and great is in the prep.
          </p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 gap-6 lg:gap-7">
          {FEATURED_SERVICES.map((service, i) => (
            <ServiceCard key={service.slug} service={service} delay={(i % 2) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
