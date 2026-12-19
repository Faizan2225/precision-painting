"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Palette, Quote, Star } from "lucide-react";
import Eyebrow from "../Eyebrow";
import BusinessName from "../BusinessName";
import { BUSINESS } from "@/content/business";
import { REVIEWS } from "@/content/home";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="relative flex gap-1 mb-6" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? "fill-brand-400 text-brand-400" : "text-ink-200"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/** Shown until real reviews are added to REVIEWS: points visitors to the Google reviews. */
function GoogleReviewsCard() {
  return (
    <div className="card-surface p-8 sm:p-12 overflow-hidden relative">
      <Quote className="absolute top-6 right-8 h-16 w-16 text-brand-100" strokeWidth={1} aria-hidden="true" />
      <Stars rating={5} />
      <p className="animate-fade-in relative font-display text-2xl sm:text-[1.75rem] leading-[1.4] text-ink-800 font-medium">
        &ldquo;100+ five-star reviews from homeowners and businesses across Fort Myers, Cape Coral
        and Southwest Florida.&rdquo;
      </p>
      <div className="mt-8 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-ink-950 border-2 border-brand-200">
          <Palette className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold text-ink-900">
            <BusinessName />
          </p>
          <a
            href={BUSINESS.gmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            Read our reviews on Google
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = REVIEWS.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next, count]);

  const review = REVIEWS[index];
  const navButton =
    "flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 hover:border-ink-400 hover:text-ink-950 transition-colors cursor-pointer";

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="card-surface p-8 sm:p-12 overflow-hidden relative">
        <Quote className="absolute top-6 right-8 h-16 w-16 text-brand-100" strokeWidth={1} aria-hidden="true" />
        <Stars rating={review.rating} />
        <blockquote
          key={index}
          className="animate-fade-in relative font-display text-2xl sm:text-[1.75rem] leading-[1.4] text-ink-800 font-medium"
        >
          &ldquo;{review.quote}&rdquo;
        </blockquote>
        <div className="mt-8">
          <p className="font-semibold text-ink-900">{review.name}</p>
          <p className="text-sm text-ink-500">{review.role}</p>
        </div>
      </div>
      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={prev} className={navButton} aria-label="Previous testimonial">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === index ? "w-8 bg-brand-500" : "w-2.5 bg-ink-300 hover:bg-ink-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" onClick={next} className={navButton} aria-label="Next testimonial">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-ink-50 py-24 sm:py-28">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow centered>Client Stories</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            Backed by 100+ five-star reviews
          </h2>
        </div>
        <div className="reveal-scale mt-14 relative max-w-4xl mx-auto" data-delay="2">
          {REVIEWS.length > 0 ? <ReviewCarousel /> : <GoogleReviewsCard />}
        </div>
      </div>
    </section>
  );
}
