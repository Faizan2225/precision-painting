import Image from "next/image";
import Eyebrow from "../Eyebrow";
import Icon from "../Icon";
import BusinessName from "../BusinessName";
import { IMAGES } from "@/content/images";
import { WHY_POINTS } from "@/content/home";

export default function Why() {
  return (
    <section id="about" className="bg-white py-24 sm:py-28">
      <div className="container-wide grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        <div className="relative">
          <div className="reveal-scale zoom-img relative rounded-[2rem] shadow-lift overflow-hidden aspect-[5/4] max-w-[30rem]">
            <Image
              src={IMAGES.paintingInProgress.src}
              alt={IMAGES.paintingInProgress.alt}
              fill
              sizes="(min-width: 1024px) 30rem, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="reveal-left absolute -bottom-8 -right-4 sm:right-6 w-48 rounded-2xl shadow-lift overflow-hidden border-4 border-white aspect-[4/5]"
            data-delay="2"
          >
            <Image src={IMAGES.prepLadderSprayer.src} alt={IMAGES.prepLadderSprayer.alt} fill sizes="12rem" className="object-cover" />
          </div>
          <div
            className="reveal-right absolute -top-6 -left-2 sm:-left-6 rounded-2xl bg-brand-500 text-ink-950 px-5 py-4 shadow-lift"
            data-delay="3"
          >
            <p className="font-display text-3xl font-bold leading-none">700+</p>
            <p className="text-xs font-semibold mt-1">Projects completed</p>
          </div>
          <div className="pointer-events-none absolute -z-10 -bottom-12 -left-12 h-40 w-40 rounded-full bg-sage-200/50 blur-2xl" />
        </div>

        <div>
          <Eyebrow>Why Precision</Eyebrow>
          <h2 className="reveal section-title mt-4" data-delay="1">
            The detail you notice, the prep you don&apos;t
          </h2>
          <p className="reveal mt-5 text-lg text-ink-600 leading-relaxed" data-delay="2">
            Great painting is mostly preparation. At <BusinessName className="font-semibold text-ink-800" />{" "}
            we patch, sand, caulk and prime before the finish coat goes on. That&apos;s the work
            that makes paint last in the Florida climate, and it&apos;s what most contractors skip.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-6">
            {WHY_POINTS.map((point, i) => (
              <div key={point.title} className="reveal flex gap-4" data-delay={String((i % 2) + 1)}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
                  <Icon name={point.icon} className="h-5 w-5" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-900">{point.title}</h3>
                  <p className="mt-1 text-sm text-ink-600 leading-relaxed">{point.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
