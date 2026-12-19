"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "../Eyebrow";
import { PORTFOLIO, PORTFOLIO_FILTERS as FILTERS } from "@/content/home";

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = useMemo(
    () => (filter === "All" ? PORTFOLIO : PORTFOLIO.filter((item) => item.category === filter)),
    [filter],
  );

  // Same as the template: items shown after filtering appear immediately.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll("#portfolio .reveal-scale").forEach((el) => el.classList.add("is-visible"));
    });
    return () => cancelAnimationFrame(frame);
  }, [filter]);

  return (
    <section id="portfolio" className="bg-ink-50 py-24 sm:py-28">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Recent Work</Eyebrow>
            <h2 className="reveal section-title mt-4" data-delay="1">
              A finish worth framing
            </h2>
            <p className="reveal mt-4 text-lg text-ink-600 leading-relaxed" data-delay="2">
              Every project is a portfolio piece. Here&apos;s a selection of residential and
              commercial work.
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-2" data-delay="2" role="group" aria-label="Filter projects">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                aria-pressed={filter === name}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  filter === name
                    ? "bg-ink-900 text-ink-50 shadow-soft"
                    : "bg-white text-ink-600 border border-ink-200 hover:border-ink-400 hover:text-ink-900"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="reveal-scale group relative zoom-img aspect-[4/3] rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-shadow duration-500"
              data-delay={String((i % 3) + 1)}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-ink-950/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-300">{item.category}</span>
                <h3 className="mt-1 font-display text-xl font-semibold leading-tight">{item.title}</h3>
                <p className="mt-0.5 text-sm text-ink-200">{item.location}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a href="#contact" className="btn-dark">
            Start Your Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
