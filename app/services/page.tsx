import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential, corporate office, showroom, hotel & resort and restaurant interior design in Dhaka — every sector designed, built and lit end-to-end by Wiremesh Design Studio.",
};

const FINISHES = [
  "Fluted Oak",
  "Book-matched Stone",
  "Smoked Glass",
  "Warm LED Coves",
  "Bouclé Wool",
  "Marble",
  "Matte Lacquer",
  "Brass & Black Steel",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Five sectors, <span className="serif-italic text-champagne">one studio</span>
          </>
        }
        intro="Residential interiors, corporate offices, showrooms, hotels, restaurants and cafés — every sector of a Wiremesh commission is designed, built and lit under one roof, from first site visit to the final switch of a lamp."
        img="/images/kitchen-open-plan.jpg"
        meta="Dhaka · Bangladesh"
      />

      {/* Services index with cursor-following plate */}
      <Services />

      {/* Finishes ticker */}
      <div className="bg-espresso pb-4 pt-10">
        <Marquee dark items={FINISHES} />
      </div>

      {/* The journey */}
      <Process />

      {/* CTA row */}
      <section className="hairline bg-parchment py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <p className="font-serif text-[1.8rem] font-light text-ink">
            Something <span className="serif-italic text-gold">enduring</span> begins here.
          </p>
          <Link
            href="/contact"
            className="link-line text-[0.68rem] uppercase tracking-[0.3em] text-ink"
          >
            Speak with the studio
          </Link>
        </div>
      </section>
    </>
  );
}
