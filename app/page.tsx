import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Testimonials from "@/components/Testimonials";
import PhilosophyTeaser from "@/components/home/PhilosophyTeaser";
import FeaturedWorks from "@/components/home/FeaturedWorks";
import ServicesTeaser from "@/components/home/ServicesTeaser";
import Faq from "@/components/home/Faq";
import { FAQ_ITEMS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Wiremesh Design Studio — Interior Design in Dhaka, Bangladesh",
  description:
    "An interior design studio in Dhaka composing houses and offices of bespoke luxury — residential, corporate office, showroom, hotel and restaurant interiors, designed, built and lit turnkey under one roof.",
};

export default function Home() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <Hero />
      <Marquee />
      <PhilosophyTeaser />
      <FeaturedWorks />
      <ServicesTeaser />
      <Testimonials />
      <Faq />
    </>
  );
}
