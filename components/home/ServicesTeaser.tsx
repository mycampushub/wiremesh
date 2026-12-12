"use client";

import Link from "next/link";
import Reveal from "../Reveal";
import { SERVICES } from "@/lib/services";

/** The studio's five sectors, condensed — each opens its detail page. */
export default function ServicesTeaser() {
  return (
    <section className="hairline bg-parchment py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow">What We Do</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mt-6 text-ink">
                Five sectors, <span className="serif-italic text-gold">one studio</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="meta max-w-xs !text-taupe">
              Every sector designed, built and lit end-to-end.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-12 items-center gap-x-6 border-t border-ink/10 py-8 transition-colors duration-500 hover:bg-ivory/70"
              >
                <span className="col-span-2 font-serif text-[1.1rem] italic text-gold/70 md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-10 font-serif text-[1.5rem] font-light leading-tight text-ink transition-transform duration-500 group-hover:translate-x-3 md:col-span-6">
                  {s.name}
                </h3>
                <span className="col-span-3 col-start-10 hidden items-center justify-end gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-ink/40 transition-colors duration-500 group-hover:text-gold md:flex">
                  Explore
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">
                    &#8594;
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-ink/10" />
        </div>
      </div>
    </section>
  );
}
