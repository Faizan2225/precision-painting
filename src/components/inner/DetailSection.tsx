import Image from "next/image";
import type { Photo } from "@/content/images";
import { CircleCheck } from "lucide-react";
import Eyebrow from "../Eyebrow";

/** Inner-page content block, laid out like the template's "Why Precision" section. */
export default function DetailSection({
  eyebrow,
  title,
  paragraphs,
  benefits,
  image,
  badge,
}: {
  eyebrow: string;
  title: string;
  paragraphs: React.ReactNode[];
  benefits: { title: string; text: string }[];
  image: Photo;
  badge: { value: string; label: string };
}) {
  return (
    <section id="about" className="bg-white py-24 sm:py-28">
      <div className="container-wide grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        <div className="relative">
          <div className="reveal-scale zoom-img relative rounded-[2rem] shadow-lift overflow-hidden aspect-[5/4] max-w-[30rem]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
          </div>
          <div
            className="reveal-right absolute -top-6 -left-2 sm:-left-6 rounded-2xl bg-brand-500 text-ink-950 px-5 py-4 shadow-lift"
            data-delay="3"
          >
            <p className="font-display text-3xl font-bold leading-none">{badge.value}</p>
            <p className="text-xs font-semibold mt-1">{badge.label}</p>
          </div>
          <div className="pointer-events-none absolute -z-10 -bottom-12 -left-12 h-40 w-40 rounded-full bg-sage-200/50 blur-2xl" />
        </div>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            {title}
          </h2>
          {paragraphs.map((text, i) => (
            <p key={i} className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
              {text}
            </p>
          ))}
          <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-6">
            {benefits.map((benefit, i) => (
              <div key={benefit.title} className="reveal flex gap-4" data-delay={String((i % 2) + 1)}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
                  <CircleCheck className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-900">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-ink-600 leading-relaxed">{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
