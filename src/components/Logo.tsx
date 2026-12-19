import Link from "next/link";
import { Palette } from "lucide-react";

/** Template logo mark. Swap for the client's updated logo when it arrives. */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group w-fit" aria-label="Precision Painting home">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-ink-950 ${
          dark ? "" : "shadow-soft transition-transform group-hover:scale-110 group-hover:rotate-6"
        }`}
      >
        <Palette className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className={`font-display text-xl font-semibold ${dark ? "text-white" : "tracking-tight"}`}>
        Precision <span className={dark ? "text-brand-400" : "text-brand-600"}>Painting</span>
      </span>
    </Link>
  );
}
