import { ArrowRight, Check, Sparkles } from "lucide-react";
import Eyebrow from "../Eyebrow";
import { PRICING } from "@/content/home";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24 sm:py-28">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow centered>Transparent Pricing</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            Straightforward packages
          </h2>
          <p className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
            Every quote is clear and itemized. The price we agree on is the price you pay, with no
            surprise add-ons.
          </p>
        </div>
        <div className="mt-14 grid lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING.map((tier, i) => (
            <div
              key={tier.name}
              className={`reveal-scale relative flex flex-col rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                tier.popular
                  ? "bg-ink-950 text-ink-50 shadow-lift lg:scale-[1.03] lg:-my-2"
                  : "card-surface hover:shadow-lift"
              }`}
              data-delay={String(i + 1)}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-brand-500 text-ink-950 px-4 py-1.5 text-xs font-bold shadow-soft">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Most Popular
                </div>
              )}
              <h3 className={`font-display text-2xl font-semibold ${tier.popular ? "text-white" : "text-ink-900"}`}>
                {tier.name}
              </h3>
              {tier.tagline && (
                <p className={`mt-2 text-sm leading-relaxed ${tier.popular ? "text-ink-300" : "text-ink-500"}`}>
                  {tier.tagline}
                </p>
              )}
              <div className="mt-6 flex items-baseline gap-1.5">
                <span
                  className={`font-display text-5xl font-bold tracking-tight ${
                    tier.popular ? "text-white" : "text-ink-950"
                  }`}
                >
                  {tier.price}
                </span>
                <span className="text-sm font-medium text-ink-400">{tier.unit}</span>
              </div>
              <ul className="mt-7 space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        tier.popular ? "bg-brand-500 text-ink-950" : "bg-sage-100 text-sage-700"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className={tier.popular ? "text-ink-200" : "text-ink-700"}>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 group ${tier.popular ? "btn-light" : "btn-primary"}`}>
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
        <p className="reveal mt-10 text-center text-sm text-ink-500">
          Prices are starting estimates. Final quotes are provided after a free on-site estimate.
        </p>
      </div>
    </section>
  );
}
