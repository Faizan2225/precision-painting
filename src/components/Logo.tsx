import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/content/images";

/**
 * The client's badge logo. In the header it sits beside a "Precision Painting"
 * wordmark set in the logo's lettering style; in the footer (dark) it stands alone, larger.
 */
export default function Logo({ dark = false }: { dark?: boolean }) {
  if (dark) {
    return (
      <Link href="/" className="block w-fit" aria-label="Precision Painting home">
        <Image
          src={IMAGES.logo.src}
          alt={IMAGES.logo.alt}
          width={473}
          height={480}
          sizes="192px"
          className="h-44 sm:h-48 w-auto drop-shadow-sm"
        />
      </Link>
    );
  }

  return (
    <Link href="/" className="flex items-center gap-3 group w-fit" aria-label="Precision Painting home">
      <Image
        src={IMAGES.logo.src}
        alt=""
        width={473}
        height={480}
        sizes="(min-width: 1024px) 120px, 88px"
        priority
        className="h-[88px] lg:h-[120px] w-auto shrink-0 drop-shadow-sm transition-transform group-hover:scale-105"
      />
      <span className="font-logo flex flex-col leading-none text-ink-950">
        <span className="text-[1.35rem] sm:text-2xl font-black tracking-[0.02em]">Precision</span>
        <span className="mt-1 text-[0.8rem] sm:text-[0.9rem] font-bold tracking-[0.28em] text-brand-600">Painting</span>
      </span>
    </Link>
  );
}
