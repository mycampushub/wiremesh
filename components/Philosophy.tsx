"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";

const STATS = [
  { value: 16, suffix: "+", label: "Years of Experience" },
  { value: 200, suffix: "+", label: "Projects Designed & Built" },
  { value: 6, suffix: "", label: "Disciplines Under One Roof" },
  { value: 360, suffix: "°", label: "Turnkey — Design Through Handover" },
];

/**
 * Editorial philosophy spread: statement typography, a two-plate
 * image collage with drift, founder signature and a stats rule.
 */
export default function Philosophy() {
  return (
    <section id="philosophy" className="relative overflow-hidden bg-ivory py-20 md:py-40">
      <div className="shell">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Statement */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Our Philosophy</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mt-7 text-ink">
                We believe a room should <span className="serif-italic text-gold">hush</span>
                <span className="block md:contents"> the moment you enter —</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <h2 className="display-2 text-ink/85">
                <span className="block md:contents">and speak only of the life</span>
                <span className="serif-italic text-gold"> lived within.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="body-lead mt-10 max-w-xl">
                Wiremesh Design Studio is an interior design studio in Dhaka,
                Bangladesh, led by architect M. L. Ashraful Islam. We design and
                build complete interiors for houses and offices — bespoke luxury
                with understated confidence, composed from organic textures.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="body-lead mt-5 max-w-xl">
                Nothing is merely decorated; everything is composed. Fluted oak,
                book-matched stone, smoked glass and warm light are layered
                until a room feels inevitable — a quiet, warm permanence that
                grows more beautiful with use.
              </p>
            </Reveal>
            <Reveal delay={0.36}>
              <p className="mt-12 font-serif text-[2rem] italic leading-none text-ink/80">
                M. L. Ashraful Islam
              </p>
              <p className="meta mt-3 !text-taupe">Principal Architect</p>
            </Reveal>
          </div>

          {/* Collage */}
          <div className="relative lg:col-span-5">
            <Reveal className="img-zoom group aspect-[3/4] w-[82%]" delay={0.1}>
              <img
                src="/images/vanity-corner.jpg"
                alt="Vanity corner with marble, arch mirror and warm lamplight — a Wiremesh residence"
                loading="lazy"
              />
            </Reveal>
            <Reveal
              className="img-zoom group absolute -bottom-14 right-0 aspect-[4/5] w-[52%] border-[10px] border-ivory shadow-[0_30px_60px_-30px_rgba(23,18,14,0.45)]"
              delay={0.28}
            >
              <img
                src="/images/dressing-room.jpg"
                alt="Dressing suite with LED-lit glass cabinetry"
                loading="lazy"
              />
            </Reveal>
            <p className="meta absolute -bottom-2 right-0 hidden rotate-90 text-ink/40 md:block">
              Fig. 01 — A Wiremesh residence, Dhaka
            </p>
          </div>
        </div>

        {/* Stats rule — extra desktop headroom so the collage's rotated
            caption (which breaks the grid box) never crosses the hairline */}
        <div className="hairline mt-24 grid grid-cols-2 gap-x-8 gap-y-10 pt-12 md:mt-44 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
              <p className="font-serif text-[3.4rem] font-light leading-none text-ink">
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
