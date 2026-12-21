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
        width={432}
        height={480}
        sizes={dark ? "88px" : "58px"}
        priority={!dark}
        className={`w-auto shrink-0 drop-shadow-sm ${
          dark ? "h-24" : "h-16 transition-transform group-hover:scale-105"
        }`}
      />
      <span className={`font-display text-xl font-semibold ${dark ? "text-white" : "tracking-tight"}`}>
        Precision <span className={dark ? "text-brand-400" : "text-brand-600"}>Painting</span>
      </span>
    </Link>
  );
}
