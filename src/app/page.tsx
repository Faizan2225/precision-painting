import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Why from "@/components/home/Why";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/JsonLd";
import { HOME_FAQS } from "@/content/home";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <Hero />
      <Stats />
      <Services />
      <Why />
      <Portfolio />
      <Process />
      <Testimonials />
      <Pricing />
      <Faq faqs={HOME_FAQS} />
      <Contact />
    </>
  );
}
