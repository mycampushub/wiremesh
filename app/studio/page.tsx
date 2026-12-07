import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Philosophy from "@/components/Philosophy";
import PressList from "@/components/PressList";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The Wiremesh studio — our philosophy, our principal architect, and the projects currently on the boards in Dhaka and beyond.",
};

const LOCATIONS = [
  {
    city: "Dhaka",
    role: "Studio & Works",
    detail: "Bashundhara R/A · Dhanmondi 7A · Uttara Sector-3 · Banani DOHS",
  },
  {
    city: "Barishal",
    role: "On the Boards",
    detail: "Duplex residence — concept in development",
  },
  {
    city: "Consultations",
    role: "By Appointment",
    detail: "At your site — or over coffee in Dhaka",
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="The Studio"
        title={
          <>
            The art of <span className="serif-italic text-champagne">quiet</span> luxury
          </>
        }
        intro="Wiremesh Design Studio is an interior design studio in Dhaka, Bangladesh — composing houses and offices of bespoke luxury, with understated confidence and organic textures."
        img="/images/screen-dining.jpg"
        meta="Dhaka · Bangladesh"
      />

      {/* Full philosophy spread + stats */}
      <Philosophy />

      {/* Current projects */}
      <PressList />

      {/* Locations */}
      <section className="hairline bg-parchment py-16">
        <div className="shell grid gap-10 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <Reveal key={l.city} delay={i * 0.08}>
              <p className="font-serif text-[1.6rem] font-light text-ink">
                {l.city}
                <span className="serif-italic text-gold"> — {l.role}</span>
              </p>
              <p className="meta mt-3 !text-taupe">{l.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA row — ivory, to close after the parchment locations band */}
      <section className="bg-ivory py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <p className="font-serif text-[1.8rem] font-light text-ink">
            Meet us over <span className="serif-italic text-gold">coffee</span> — at your site or our studio.
          </p>
          <Link
            href="/contact"
            className="link-line text-[0.68rem] uppercase tracking-[0.3em] text-ink"
          >
            Arrange a visit
          </Link>
        </div>
      </section>
    </>
  );
}
