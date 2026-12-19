import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "../Icon";
import Eyebrow from "../Eyebrow";

/** Card grid of related pages (areas or services), styled with the template's card surface. */
export default function LinkGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
  background = "bg-ink-50",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  items: { title: string; text: string; href: string; icon?: string }[];
  background?: string;
}) {
  return (
    <section id={id} className={`${background} py-24 sm:py-28`}>
      <div className="container-wide">
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            {title}
          </h2>
          {intro && (
            <p className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
              {intro}
            </p>
          )}
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="reveal group card-surface p-6 flex gap-4 hover:shadow-lift hover:-translate-y-1 transition-all duration-500"
              data-delay={String((i % 3) + 1)}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 border border-brand-100 group-hover:bg-brand-500 group-hover:text-ink-950 transition-colors">
                <Icon name={item.icon ?? "map"} className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 font-display text-xl font-semibold text-ink-900">
                  {item.title}
                  <ArrowUpRight
                    className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 block text-sm text-ink-600 leading-relaxed">{item.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
