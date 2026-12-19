import Image from "next/image";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Eyebrow from "../Eyebrow";
import QuoteForm from "./QuoteForm";
import { BUSINESS, mailHref, telHref } from "@/content/business";
import { IMAGES } from "@/content/images";

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

const ITEMS: ContactItem[] = [
  { icon: Phone, label: "Call us", value: BUSINESS.phone.display, href: telHref },
  ...(BUSINESS.email ? [{ icon: Mail, label: "Email us", value: BUSINESS.email, href: mailHref }] : []),
  { icon: MapPin, label: "Service area", value: "Fort Myers, Cape Coral & SW Florida", href: "/service-areas" },
  { icon: Clock, label: "Estimates", value: "Free & no obligation" },
];

export default function Contact({
  title = "Ready to transform your space?",
  defaultService,
}: {
  title?: string;
  defaultService?: string;
}) {
  return (
    <section id="contact" className="relative bg-ink-950 text-ink-50 py-24 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={IMAGES.poolDeckRailings.src} alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-linear-to-br from-ink-950 via-ink-950/95 to-ink-900/90" />
        <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sage-600/20 blur-3xl" />
      </div>
      <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <Eyebrow className="text-brand-400">Get Started</Eyebrow>
          <h2 className="reveal section-title mt-4 text-white" data-delay="1">
            {title}
          </h2>
          <p className="reveal mt-5 text-lg text-ink-300 leading-relaxed max-w-lg" data-delay="2">
            Get a free, no-obligation estimate. We&apos;ll visit your property, answer your
            questions, and give you a clear quote.
          </p>
          <div className="reveal mt-10 grid sm:grid-cols-2 gap-5" data-delay="3">
            {ITEMS.map(({ icon: ItemIcon, label, value, href }) => {
              const content = (
                <>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-800 text-brand-400 ${
                      href ? "group-hover:bg-brand-500 group-hover:text-ink-950 transition-colors" : ""
                    }`}
                  >
                    <ItemIcon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-400 font-medium uppercase tracking-wide">{label}</p>
                    <p className="font-semibold text-white">{value}</p>
                  </div>
                </>
              );
              return href ? (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  {content}
                </a>
              ) : (
                <div key={label} className="flex items-center gap-4">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
        <div className="reveal-right" data-delay="2">
          <div className="rounded-3xl bg-white text-ink-900 p-7 sm:p-9 shadow-lift">
            <QuoteForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
