import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Philosophy from "@/components/Philosophy";
import Reveal from "@/components/Reveal";
import Monogram from "@/components/Monogram";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Wiremesh Design Studio — a Dhaka interior design practice led by architect M. L. Ashraful Islam: our philosophy, our team, and the way we work.",
};

/**
 * ── Team ──────────────────────────────────────────────────────
 * Only the principal is confirmed. The discipline cards below
 * describe the team's makeup without inventing names; swap in
 * real member cards (photo, name, role) as details arrive.
 * ──────────────────────────────────────────────────────────────
 */
const DISCIPLINES = [
  {
    title: "Architecture & Interior Design",
    body: "Concept, layout and detail — every plan, screen and millimetre drawn inside the studio.",
  },
  {
    title: "Joinery & Fit-out",
    body: "Our own factory teams in Uttarbadda — furniture, cabinetry and kitchens built to the drawing.",
  },
  {
    title: "Lighting & Automation",
    body: "Cove, strip and track scenes layered room by room, tuned until the house glows rather than glares.",
  },
  {
    title: "Project Management",
    body: "One point of contact from site visit to handover — timelines held, sites kept clean, costs explained.",
  },
];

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
    detail: "At your site — or over coffee at the Madani Avenue office",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Studio"
        title={
          <>
            The art of <span className="serif-italic text-champagne">quiet</span> luxury
          </>
        }
        intro="Wiremesh Design Studio is an interior design practice in Dhaka, Bangladesh — composing houses and offices of bespoke luxury for sixteen years, with understated confidence and organic textures."
        img="/images/screen-dining.jpg"
        meta="Dhaka · Bangladesh"
      />

      {/* Philosophy spread + stats (16+ years, 200+ projects) */}
      <Philosophy />

      {/* ── The team ──────────────────────────────────── */}
      <section className="hairline bg-parchment py-24 md:py-32">
        <div className="shell">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            {/* Principal spotlight */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow">The Team</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display-3 mt-6 text-ink">
                  Led by an architect, <span className="serif-italic text-gold">run as a family</span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 text-[0.92rem] font-light leading-8 text-taupe">
                  Every commission begins and ends on one desk — the
                  principal&rsquo;s. Drawings are not handed off; the person
                  who measures your rooms is the person who answers for them
                  at handover.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 border-l-2 border-gold/60 pl-8">
                  <p className="font-serif text-[2rem] italic leading-none text-ink/85">
                    M. L. Ashraful Islam
                  </p>
                  <p className="meta mt-3 !text-taupe">Principal Architect</p>
                  <p className="mt-5 text-[0.85rem] font-light leading-7 text-taupe">
                    Founder of Wiremesh Design Studio — designing and building
                    complete interiors across Dhaka and beyond, from private
                    residences to corporate floors.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Disciplines — the wider team */}
            <div className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:col-span-7">
              {DISCIPLINES.map((d, i) => (
                <Reveal key={d.title} delay={(i % 2) * 0.08}>
                  <div className="h-full bg-parchment p-8 transition-colors duration-500 hover:bg-ivory/60">
                    <Monogram size="xs" tone="gold" className="mb-5" />
                    <h3 className="font-serif text-[1.3rem] font-light leading-snug text-ink">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-[0.85rem] font-light leading-7 text-taupe">
                      {d.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Where we work ─────────────────────────────── */}
      <section className="hairline bg-ivory py-16">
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

      {/* ── CTA row ───────────────────────────────────── */}
      <section className="bg-parchment py-16">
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
