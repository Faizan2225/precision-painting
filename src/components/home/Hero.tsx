import Image from "next/image";
import { ArrowRight, CircleCheck, Clock, ShieldCheck, Star } from "lucide-react";
import BusinessName from "../BusinessName";
import { BUSINESS } from "@/content/business";
import { IMAGES } from "@/content/images";

const TRUST = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Clock, label: "Free Estimates" },
  { icon: CircleCheck, label: "5-Year Warranty" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink-50 pt-[calc(var(--header-h)+1rem)] pb-20 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-40 -left-40 h-[24rem] w-[24rem] rounded-full bg-sage-200/40 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[20rem] w-[20rem] rounded-full bg-clay-200/30 blur-3xl" />
      </div>

      <div className="container-wide grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center pt-8 sm:pt-12">
        <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-card backdrop-blur-sm sm:p-8">
          <Image
            src={IMAGES.businessCard.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="pointer-events-none object-cover opacity-[0.28] mix-blend-multiply"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-white/55" />
          <div className="relative">
            <div className="reveal flex items-center gap-3 rounded-full border border-ink-200 bg-white/70 backdrop-blur px-4 py-2 w-fit shadow-soft">
              <span className="flex -space-x-1.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                ))}
              </span>
              <span className="text-xs font-semibold text-ink-700">100+ five-star reviews</span>
            </div>

            <h1
              className="reveal mt-6 font-display text-[2.6rem] sm:text-6xl lg:text-[4.1rem] font-semibold leading-[1.04] tracking-tight"
              data-delay="1"
            >
              <BusinessName className="hover:no-underline">
                Precision Painting <em className="not-italic text-brand-600">&amp; Handyman</em> Services
              </BusinessName>
            </h1>

            <p className="reveal mt-5 max-w-xl text-lg leading-relaxed text-ink-600" data-delay="2">
              {BUSINESS.tagline} <BusinessName className="font-semibold text-ink-800" /> delivers
              quality interior, exterior and commercial painting plus handyman services across Fort
              Myers, Cape Coral and Southwest Florida, backed by a 5-year warranty.
            </p>

            <div className="reveal mt-8 flex flex-col sm:flex-row gap-3" data-delay="3">
              <a href="#contact" className="btn-primary group text-base px-7 py-3.5">
                Get Your Free Quote
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#portfolio" className="btn-outline text-base px-7 py-3.5">
                View Our Work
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
        </div>

        <div className="relative">
          <div className="reveal-scale relative z-10" data-delay="2">
            <div className="zoom-img relative rounded-[2rem] shadow-lift overflow-hidden aspect-[4/5] max-w-[26rem] mx-auto">
              <Image
                src={IMAGES.openPlanLiving.src}
                alt={IMAGES.openPlanLiving.alt}
                fill
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          <div
            className="reveal-left absolute -bottom-6 -left-2 sm:left-0 z-20 w-56 rounded-2xl bg-white shadow-lift border border-ink-100 p-4"
            data-delay="4"
          >
            <div className="flex items-center gap-3">
              <div className="zoom-img relative h-14 w-14 rounded-xl overflow-hidden shrink-0">
                <Image src={IMAGES.paintingInProgress.src} alt={IMAGES.paintingInProgress.alt} fill sizes="56px" className="object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-sage-600">Now serving</p>
                <p className="text-sm font-semibold text-ink-900 leading-tight">Fort Myers &amp; Cape Coral</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-ink-100 overflow-hidden">
              <div className="h-full w-[78%] rounded-full bg-linear-to-r from-brand-400 to-brand-600" />
            </div>
            <p className="mt-1.5 text-xs text-ink-500">25+ years · 700+ projects</p>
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
