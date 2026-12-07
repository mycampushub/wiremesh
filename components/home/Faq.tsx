"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";
import { FAQ_ITEMS } from "@/lib/faq";

/** Homepage FAQ — numbered hairline rows that open and close quietly. */
export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="hairline bg-parchment py-24 md:py-32">
      <div className="shell grid gap-14 md:grid-cols-12">
        {/* Heading */}
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow">Questions</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-3 mt-6 text-ink">
              Asked <span className="serif-italic text-gold">often</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-[0.88rem] font-light leading-7 text-taupe">
              The questions Dhaka clients ask before the first site visit —
              answered plainly.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-8">
              <Link
                href="/contact"
                className="link-line text-[0.66rem] uppercase tracking-[0.3em] text-ink"
              >
                Ask us directly
              </Link>
            </p>
          </Reveal>
        </div>

        {/* Rows */}
        <div className="md:col-span-8">
          {FAQ_ITEMS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="border-t border-ink/10">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-baseline gap-5 py-7 text-left"
                  >
                    <span className="font-serif text-[0.8rem] italic text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-serif text-[1.25rem] font-light leading-snug transition-colors duration-500 group-hover:text-gold md:text-[1.4rem] ${
                        isOpen ? "text-gold" : "text-ink"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`relative inline-flex h-4 w-4 shrink-0 items-center justify-center self-center text-gold transition-transform duration-500 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <span className="absolute h-4 w-px bg-current" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-10 pr-2 pb-8 text-[0.88rem] font-light leading-7 text-taupe md:pr-10">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <div className="border-t border-ink/10" />
        </div>
      </div>
    </section>
  );
}
