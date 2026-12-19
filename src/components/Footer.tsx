import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import BusinessName from "./BusinessName";
import { BUSINESS, mailHref, telHref } from "@/content/business";
import { SERVICES } from "@/content/services";
import { AREAS } from "@/content/areas";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Services", links: SERVICES.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { title: "Service Areas", links: AREAS.map((a) => ({ label: a.name, href: `/service-areas/${a.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "Why Precision", href: "/#about" },
      { label: "Our Process", href: "/#process" },
      { label: "Portfolio", href: "/#portfolio" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Reviews", href: "/#testimonials" },
      { label: "FAQ", href: "/#faq" },
      { label: "Free Quote", href: "/#contact" },
    ],
  },
];

/** Cached so the static prerender can include it; refreshed on each deploy. */
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300 border-t border-ink-800">
      <div className="container-wide py-16">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
          <div>
            <Logo dark />
            <p className="mt-5 text-sm leading-relaxed max-w-xs text-ink-400">
              <BusinessName className="text-ink-300" />: interior, exterior and commercial painting
              plus handyman services. Licensed &amp; insured, free estimates, and a 5-year warranty.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={BUSINESS.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-800 text-ink-300 hover:bg-brand-500 hover:text-ink-950 transition-colors"
                aria-label="Find us on Google"
              >
                <MapPin strokeWidth={2} className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={telHref}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-800 text-ink-300 hover:bg-brand-500 hover:text-ink-950 transition-colors"
                aria-label={`Call ${BUSINESS.phone.display}`}
              >
                <Phone strokeWidth={2} className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">{column.title}</h4>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-400 hover:text-brand-400 transition-colors drip-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-ink-800 grid sm:grid-cols-3 gap-5">
          <a href={telHref} className="flex items-center gap-3 group">
            <Phone className="h-5 w-5 text-brand-400 group-hover:scale-110 transition-transform" aria-hidden="true" />
            <span className="text-sm">{BUSINESS.phone.display}</span>
          </a>
          {BUSINESS.email && (
            <a href={mailHref} className="flex items-center gap-3 group">
              <Mail className="h-5 w-5 text-brand-400 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span className="text-sm">{BUSINESS.email}</span>
            </a>
          )}
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-brand-400" aria-hidden="true" />
            <span className="text-sm">{BUSINESS.regionLabel}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500 text-center sm:text-left">
            © <CopyrightYear /> <BusinessName />. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-xs text-ink-500">
              Built by{" "}
              <a
                href="https://upscalers.us"
                target="_blank"
                rel="noopener"
                className="hover:text-brand-400 transition-colors"
              >
                Upscalers
              </a>
            </p>
            <a
              href="#top"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 text-ink-300 hover:bg-brand-500 hover:text-ink-950 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
