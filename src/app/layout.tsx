import type { Metadata } from "next";
import { Cinzel, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import { BUSINESS } from "@/content/business";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

/** Closest web font to the lettering in the client's logo ("PRECISION PAINTING"). */
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name} | Painting in Fort Myers & Cape Coral, FL`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: BUSINESS.description,
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    images: ["/images/general/business-card.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable} ${cinzel.variable}`}>
      <body>
        <JsonLd data={localBusinessSchema()} />
        <div className="min-h-screen bg-ink-50 overflow-x-hidden">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
        <RevealObserver />
      </body>
    </html>
  );
}
