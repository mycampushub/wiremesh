"use client";

import Link from "next/link";
import Reveal from "../Reveal";
import Counter from "../Counter";

/**
 * ── Placeholder figures ─────────────────────────────────────────
 * The studio's public pages don't state real figures yet; these two
 * are editable stand-ins. Set them to the real numbers when known.
 * ────────────────────────────────────────────────────────────────
 */
const YEARS_OF_EXPERIENCE = 8;
const PROJECTS_DELIVERED = 40;

const STATS = [
  { value: YEARS_OF_EXPERIENCE, suffix: "+", label: "Years of Experience" },
  { value: PROJECTS_DELIVERED, suffix: "+", label: "Projects Designed & Built" },
  { value: 5, suffix: "+", label: "Dhaka Neighbourhoods Served" },
  { value: 360, suffix: "°", label: "Turnkey, Drawing to Handover" },
];

/** A quiet statement, one plate, and the numbers behind the practice. */
export default function PhilosophyTeaser() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="shell">
        <div className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* Statement */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Our Philosophy</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mt-7 text-ink">
                We believe a room should <span className="serif-italic text-gold">hush</span> the
                moment you enter — and speak only of the life{" "}
                <span className="serif-italic text-gold">lived within.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="body-lead mt-8 max-w-xl">
                An interior design studio in Dhaka composing houses and offices of
                bespoke luxury — understated confidence, organic textures, and
                every scope from fit-out to final light under one roof.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <Link
                href="/studio"
                className="link-line mt-10 inline-block text-[0.68rem] uppercase tracking-[0.3em] text-ink"
              >
                Enter the Studio
              </Link>
            </Reveal>
          </div>

          {/* Plate */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <Link
              href="/studio"
              data-cursor="View"
              aria-label="Inside a Wiremesh residence — visit the studio page"
              className="group block"
            >
              <div className="img-zoom relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/living-l-sofa.jpg"
                  alt="A calm Dhaka living room composed by Wiremesh Design Studio — linen seating, warm lamplight and fluted joinery"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <p className="meta absolute bottom-5 left-6 !text-ivory/95">
                  Fig. 01 — A Wiremesh residence, Dhaka
                </p>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Stats rule */}
        <div className="hairline mt-20 grid grid-cols-2 gap-x-8 gap-y-10 pt-12 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
              <p className="font-serif text-[3.2rem] font-light leading-none text-ink">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="meta mt-3">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
