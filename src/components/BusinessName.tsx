import type { ReactNode } from "react";
import { BUSINESS } from "@/content/business";

/**
 * The business name, always linked to the Google Business Profile.
 * Use this everywhere the name appears as text (not for the logo, which links home).
 */
export default function BusinessName({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={BUSINESS.gmbUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`hover:underline decoration-brand-400 underline-offset-4 ${className}`}
    >
      {children ?? BUSINESS.name}
    </a>
  );
}
