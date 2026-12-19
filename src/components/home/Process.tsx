import Eyebrow from "../Eyebrow";
import Icon from "../Icon";
import { PROCESS_STEPS } from "@/content/home";

export default function Process() {
  return (
    <section id="process" className="bg-ink-950 py-24 sm:py-28 text-ink-50 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-grain" />
      <div className="pointer-events-none absolute top-1/4 -right-32 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-sage-600/15 blur-3xl" />
      <div className="container-wide relative">
        <div className="max-w-2xl">
          <Eyebrow className="text-brand-400">How It Works</Eyebrow>
          <h2 className="reveal section-title mt-4 text-white" data-delay="1">
            Five steps from quote to flawless finish
          </h2>
          <p className="reveal mt-5 text-lg text-ink-300 leading-relaxed" data-delay="2">
            A clear, guided process so you always know what happens next, and when.
          </p>
        </div>
        <div className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-5 rounded-3xl overflow-hidden bg-ink-800/50 border border-ink-800">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.num}
              className="reveal group relative bg-ink-950 p-7 hover:bg-ink-900 transition-colors duration-500"
              data-delay={String((i % 5) + 1)}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-bold text-ink-700 group-hover:text-brand-500/40 transition-colors duration-500">
                  {step.num}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 group-hover:bg-brand-500 group-hover:text-ink-950 transition-all duration-500">
                  <Icon name={step.icon} className="h-5 w-5" strokeWidth={2.2} />
                </div>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-400 leading-relaxed">{step.text}</p>
              {i < PROCESS_STEPS.length - 1 && (
                <span className="hidden lg:block absolute top-1/2 -right-3 z-10 -translate-y-1/2 h-6 w-6 items-center justify-center rounded-full bg-ink-800 border border-ink-700">
                  <span className="block h-2 w-2 rotate-45 border-t-2 border-r-2 border-brand-400 -translate-x-0.5 translate-y-0.5" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
