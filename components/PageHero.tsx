"use client";

import type { ReactNode } from "react";
import Reveal from "./Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  img: string;
  meta?: string;
};

/**
 * Shared dark hero band for inner pages — full-bleed graded plate,
 * eyebrow, display title, optional intro and a bottom-right meta note.
 */
export default function PageHero({ eyebrow, title, intro, img, meta }: PageHeroProps) {
  return (
    <section className="relative flex h-[58vh] min-h-[460px] items-end overflow-hidden bg-ink">
      {/* Plate — the LCP element of every inner page */}
      <div className="absolute inset-0">
        <img
          src={img}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/40 to-ink/85" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_40%,rgba(23,18,14,0.5)_100%)]" />

      {/* Content */}
      <div className="shell relative z-10 pb-14 pt-32 md:pb-20">
        <Reveal>
          <p className="eyebrow eyebrow--dark !text-champagne [text-shadow:0_1px_14px_rgba(23,18,14,0.7)]">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="display-2 mt-6 max-w-3xl text-ivory [text-shadow:0_2px_22px_rgba(23,18,14,0.55)]">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-[0.95rem] font-light leading-8 text-ivory/80 [text-shadow:0_1px_10px_rgba(23,18,14,0.65)]">
              {intro}
            </p>
          </Reveal>
        )}
      </div>

      {meta && (
        <p className="absolute bottom-6 right-6 hidden text-[0.62rem] font-light uppercase tracking-[0.4em] text-ivory/45 md:right-14 md:block">
          {meta}
        </p>
      )}
    </section>
  );
}
