import Link from "next/link";
import CountUp from "./CountUp";
import { BUSINESS } from "@/content/business";
import { AREAS } from "@/content/areas";

export default function Stats() {
  return (
    <section className="relative bg-white">
      <div className="container-wide py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {BUSINESS.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 tracking-tight">
                <CountUp value={stat.value} />
                <span className="text-brand-500">{stat.suffix}</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-ink-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-ink-100 py-8 overflow-hidden">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-ink-400 mb-6">
          Proudly serving
        </p>
        <div className="relative overflow-hidden">
          <div className="marquee-track gap-16 px-8">
            {[...AREAS, ...AREAS].map((area, i) => (
              <Link
                key={`${area.slug}-${i}`}
                href={`/service-areas/${area.slug}`}
                tabIndex={i >= AREAS.length ? -1 : undefined}
                aria-hidden={i >= AREAS.length ? true : undefined}
                className="font-display text-2xl font-semibold text-ink-300 hover:text-ink-500 transition-colors whitespace-nowrap select-none"
              >
                {area.name}
              </Link>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
