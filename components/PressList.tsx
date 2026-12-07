"use client";

import Reveal from "./Reveal";

const BOARDS = [
  {
    year: "2026",
    title: "Bashundhara R/A Residence — for Uday Holdings Ltd.",
    project: "Finishing stage",
  },
  {
    year: "2026",
    title: "Banani DOHS Residence",
    project: "Fit-out ongoing",
  },
  {
    year: "2026",
    title: "Dhanmondi 7A Residence",
    project: "Interiors & lighting ongoing",
  },
  {
    year: "2026",
    title: "Uttara Sector-3 Residence",
    project: "Flooring & tiles delivered",
  },
  {
    year: "2026",
    title: "Barishal Duplex Residence — for Giyash Uddin & Laysa Ahmed",
    project: "Concept in development",
  },
];

/** Current commissions on the boards — Dhaka and beyond. */
export default function PressList() {
  return (
    <section className="hairline bg-ivory py-20 md:py-24">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">On the Boards</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display-2 mt-6 text-ink">
            Where we&rsquo;re <span className="serif-italic text-gold">working</span>
          </h2>
        </Reveal>

        <div className="mt-12">
          {BOARDS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="grid grid-cols-12 items-baseline gap-x-6 border-t border-ink/10 py-7">
                <span className="col-span-3 font-serif text-[1rem] italic text-gold md:col-span-2">
                  {p.year}
                </span>
                <p className="col-span-9 text-[0.95rem] font-light leading-7 text-ink md:col-span-6">
                  {p.title}
                </p>
                <p className="meta col-span-12 mt-1 !text-taupe md:col-span-4 md:mt-0 md:text-right">
                  {p.project}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-ink/10" />
        </div>
      </div>
    </section>
  );
}
