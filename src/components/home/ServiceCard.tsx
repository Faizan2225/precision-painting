import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "../Icon";
import type { Service } from "@/content/services";

/** The template's service card: image header with icon + title, description, 2-col bullets, link. */
export default function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  return (
    <article
      className="reveal group card-surface overflow-hidden flex flex-col hover:shadow-lift transition-shadow duration-500"
      data-delay={String(delay)}
    >
      <div className="zoom-img relative h-56 overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink-950/70 via-ink-950/10 to-transparent" />
        <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 backdrop-blur text-brand-600 shadow-soft">
          <Icon name={service.icon} className="h-5 w-5" strokeWidth={2.2} />
        </div>
        <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-semibold text-white">
          {service.name}
        </h3>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-ink-600 leading-relaxed">{service.cardText}</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-ink-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href={`/services/${service.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors group/link w-fit"
        >
          Explore {service.name.toLowerCase()}
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
