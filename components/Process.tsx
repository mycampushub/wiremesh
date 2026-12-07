"use client";

import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Site Visit & Brief",
    body: "We begin at your property — measuring the space, watching the light, listening for how you wake, dine, work and rest. The first conversation carries no obligation.",
  },
  {
    n: "02",
    title: "Concept & 3D",
    body: "Layout, material and lighting studies rendered as photo-real 3D visualizations — you walk the rooms on screen before a single wall is touched.",
  },
  {
    n: "03",
    title: "Fit-out & Craft",
    body: "Our own teams execute — false ceilings, gypsum detail, joinery, marble, kitchens and furniture built to the drawing, tracked stage by stage.",
  },
  {
    n: "04",
    title: "Reveal & Handover",
    body: "Furniture placed, lighting balanced, everything cleaned to the millimetre. We hand over the keys only when the rooms already feel like home.",
  },
];

/** The four movements of a Wiremesh commission. */
export default function Process() {
  return (
    <section id="process" className="hairline relative bg-parchment py-28 md:py-36">
      <div className="shell">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow">The Journey</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-2 mx-auto mt-6 max-w-3xl text-ink">
              From first site visit to <span className="serif-italic text-gold">final</span> light
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-ink/10 pt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.09} className="group">
              <p className="font-serif text-[3.6rem] font-light leading-none text-ink/15 transition-colors duration-700 group-hover:text-gold">
                {s.n}
              </p>
              <h3 className="mt-4 font-serif text-[1.6rem] font-light text-ink">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.86rem] font-light leading-7 text-taupe">
                {s.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
