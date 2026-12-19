import Image from "next/image";
import type { Photo } from "@/content/images";
import Link from "next/link";
import { ArrowRight, ChevronRight, CircleCheck, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS, telHref } from "@/content/business";

export interface Crumb {
  name: string;
  path: string;
}

const TRUST = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Clock, label: "Free Estimates" },
  { icon: CircleCheck, label: "5-Year Warranty" },
];

/** Inner-page hero composed from the template's hero: same backdrop, card, type scale and buttons. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  children,
  image,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
  image: Photo;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink-50 pt-[calc(var(--header-h)+1rem)] pb-20 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-40 -left-40 h-[24rem] w-[24rem] rounded-full bg-sage-200/40 blur-3xl" />
      </div>

      <div className="container-wide grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center pt-8 sm:pt-12">
        <div className="relative z-10 rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-card backdrop-blur-sm sm:p-8">
          <nav aria-label="Breadcrumb" className="reveal">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-500">
              {crumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-300" aria-hidden="true" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={crumb.path} className="hover:text-brand-600 transition-colors">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink-700">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <span className="eyebrow reveal mt-6" data-delay="1">
            <span className="h-px w-8 bg-brand-400" />
            {eyebrow}
          </span>
          <h1
            className="reveal mt-4 font-display text-[2.4rem] sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.06] tracking-tight"
            data-delay="1"
          >
            {title}
          </h1>
          <div className="reveal mt-5 max-w-xl text-lg leading-relaxed text-ink-600" data-delay="2">
            {children}
          </div>
          <div className="reveal mt-8 flex flex-col sm:flex-row gap-3" data-delay="3">
            <a href="#contact" className="btn-primary group text-base px-7 py-3.5">
              Get Your Free Quote
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={telHref} className="btn-outline text-base px-7 py-3.5">
              Call {BUSINESS.phone.display}
            </a>
          </div>
          <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" data-delay="4">
            {TRUST.map(({ icon: TrustIcon, label }, i) => (
              <span key={label} className="contents">
                {i > 0 && <span className="h-4 w-px bg-ink-200" />}
                <span className="flex items-center gap-2 text-sm font-medium text-ink-700">
                  <TrustIcon className="h-5 w-5 text-sage-600" strokeWidth={2} aria-hidden="true" />
                  {label}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="reveal-scale relative z-10" data-delay="2">
            <div className="zoom-img relative rounded-[2rem] shadow-lift overflow-hidden aspect-[4/5] max-w-[26rem] mx-auto">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 26rem, 90vw" className="object-cover" />
            </div>
          </div>
          <div
            className="reveal-right absolute -top-4 right-0 sm:-right-2 z-20 flex items-center gap-2 rounded-full bg-ink-900 text-ink-50 px-4 py-2.5 shadow-lift animate-float"
            data-delay="5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-ink-950 text-sm font-bold">
              5
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold">Year Warranty</p>
              <p className="text-[0.65rem] text-ink-300">On every project</p>
            </div>
          </div>
          <div className="pointer-events-none absolute -z-10 -top-8 -right-8 h-32 w-32 rounded-full border-2 border-dashed border-brand-300/60 animate-spin-slow" />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 80" className="w-full h-[40px] sm:h-[60px]" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,80 C480,10 960,10 1440,60 L1440,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
