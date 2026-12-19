"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FocusEvent } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { BUSINESS, telHref } from "@/content/business";
import { SERVICES } from "@/content/services";
import { AREAS } from "@/content/areas";

interface NavGroup {
  id: "services" | "areas";
  label: string;
  indexHref: string;
  indexLabel: string;
  items: { label: string; href: string }[];
}

const GROUPS: NavGroup[] = [
  {
    id: "services",
    label: "Services",
    indexHref: "/services",
    indexLabel: "All services",
    items: SERVICES.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    id: "areas",
    label: "Service Areas",
    indexHref: "/service-areas",
    indexLabel: "All service areas",
    items: AREAS.map((a) => ({ label: `${a.name}, FL`, href: `/service-areas/${a.slug}` })),
  },
];

/** Process is left out of the desktop bar to make room for the two dropdowns. */
const LINKS: { label: string; href: string; mobileOnly?: boolean }[] = [
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Process", href: "/#process", mobileOnly: true },
  { label: "Pricing", href: "/#pricing" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
];

const linkClass =
  "drip-underline text-sm font-medium text-ink-700 hover:text-ink-950 transition-colors";
const dripStyle = { "--drip-a": "#df9a3e", "--drip-b": "#c97f22" } as React.CSSProperties;

function DesktopDropdown({
  group,
  open,
  onOpenChange,
}: {
  group: NavGroup;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const closeIfFocusLeaves = (e: FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onOpenChange(false);
  };

  return (
    <li
      className="relative"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
      onBlur={closeIfFocusLeaves}
      onKeyDown={(e) => e.key === "Escape" && onOpenChange(false)}
    >
      <button
        type="button"
        className={`${linkClass} flex items-center gap-1`}
        style={dripStyle}
        aria-expanded={open}
        aria-controls={`nav-${group.id}`}
        onClick={() => onOpenChange(!open)}
      >
        {group.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={`nav-${group.id}`}
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300 ${
          open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1"
        }`}
      >
        <ul className="w-64 rounded-2xl bg-white shadow-card border border-ink-100 p-2">
          {group.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-950 transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-ink-100 pt-1">
            <Link
              href={group.indexHref}
              onClick={() => onOpenChange(false)}
              className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-ink-50 hover:text-brand-700 transition-colors"
            >
              {group.indexLabel}
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<NavGroup["id"] | null>(null);
  const [mobileGroup, setMobileGroup] = useState<NavGroup["id"] | null>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close menus after client-side navigation.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenGroup(null);
  }

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink-50/85 backdrop-blur-xl shadow-soft border-b border-ink-100"
          : "bg-transparent"
      }`}
    >
      <nav className="container-wide flex h-[var(--header-h)] items-center justify-between" aria-label="Main">
        <Logo />

        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          {GROUPS.map((group) => (
            <DesktopDropdown
              key={group.id}
              group={group}
              open={openGroup === group.id}
              onOpenChange={(open) => setOpenGroup(open ? group.id : null)}
            />
          ))}
          {LINKS.filter((link) => !link.mobileOnly).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass} style={dripStyle}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={telHref}
            className="hidden xl:flex items-center gap-2 text-sm font-semibold text-ink-800 hover:text-brand-600 transition-colors"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
            {BUSINESS.phone.display}
          </a>
          <Link href="/#contact" className="btn-primary">
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 bg-white/60 backdrop-blur text-ink-800"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
          mobileOpen
            ? "max-h-[calc(100dvh-var(--header-h))] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="container-wide pb-6 pt-2">
          <ul className="flex flex-col gap-1 rounded-2xl bg-white shadow-card border border-ink-100 p-4">
            {GROUPS.map((group) => {
              const expanded = mobileGroup === group.id;
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    onClick={() => setMobileGroup(expanded ? null : group.id)}
                    aria-expanded={expanded}
                    aria-controls={`mobile-${group.id}`}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-950 transition-colors"
                  >
                    {group.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`mobile-${group.id}`}
                    className={`grid transition-all duration-500 ease-out ${
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <ul className="overflow-hidden pl-3">
                      {[...group.items, { label: group.indexLabel, href: group.indexHref }].map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeMobile}
                            tabIndex={expanded ? 0 : -1}
                            className="block rounded-xl px-4 py-3 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-950 transition-colors"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMobile}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-950 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2">
              <a href={telHref} className="btn-outline w-full">
                Call {BUSINESS.phone.display}
              </a>
              <Link href="/#contact" onClick={closeMobile} className="btn-primary w-full">
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
