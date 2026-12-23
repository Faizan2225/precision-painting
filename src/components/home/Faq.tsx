"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Eyebrow from "../Eyebrow";
import { BUSINESS, telHref } from "@/content/business";
import type { Faq as FaqItem } from "@/content/services";

export default function Faq({
  faqs,
  title = "Answers before you ask",
}: {
  faqs: FaqItem[];
  title?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ink-50 py-24 sm:py-28">
      <div className="container-wide grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            {title}
          </h2>
          <p className="reveal mt-5 text-ink-600 leading-relaxed" data-delay="2">
            Can&apos;t find what you&apos;re looking for? Our team is one call away.
          </p>
          <a href={telHref} className="reveal btn-dark mt-6" data-delay="3">
            Call {BUSINESS.phone.display}
          </a>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              // `reveal` stays on a wrapper whose className never changes: RevealObserver adds
              // `is-visible` to it, and a re-rendered className would drop that class and hide the item.
              <div key={faq.question} className="reveal" data-delay={String((i % 4) + 1)}>
              <div
                className={`card-surface overflow-hidden transition-shadow duration-300 ${isOpen ? "shadow-lift" : ""}`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg sm:text-xl font-semibold text-ink-900 pr-2">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "bg-brand-500 text-ink-950 rotate-180" : "bg-ink-100 text-ink-600"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-6 text-ink-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
