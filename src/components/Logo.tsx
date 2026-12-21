import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/content/images";

/** The client's badge logo beside the template's "Precision Painting" wordmark. */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group w-fit" aria-label="Precision Painting home">
      <Image
        src={IMAGES.logo.src}
        alt=""
        width={473}
        height={480}
        sizes={dark ? "112px" : "68px"}
        priority={!dark}
        className={`w-auto shrink-0 drop-shadow-sm ${
          dark ? "h-28" : "h-[68px] transition-transform group-hover:scale-105"
        }`}
      />
      <span className={`font-display text-xl font-semibold ${dark ? "text-white" : "tracking-tight"}`}>
        Precision <span className={dark ? "text-brand-400" : "text-brand-600"}>Painting</span>
      </span>
    </Link>
  );
}
