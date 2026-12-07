"use client";

import Link from "next/link";
import Reveal from "../Reveal";
import { PROJECTS } from "@/lib/projects";

/**
 * Recent projects — an editorial sequence: each work is a full-width
 * cinematic row, image and information alternating sides, with a quiet
 * hairline between one project and the next.
 */
export default function FeaturedWorks() {
  return (
    <section className="hairline bg-ivory py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow">Recent Projects</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mt-6 text-ink">
                Recent <span className="serif-italic text-gold">projects</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <Link href="/portfolio" className="link-line text-[0.68rem] uppercase tracking-[0.3em] text-ink">
              View all works
            </Link>
          </Reveal>
        </div>

        <div className="mt-20">
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.slug} delay={0.04}>
                <article className="grid items-center gap-x-14 gap-y-8 py-14 md:grid-cols-12 md:py-16">
                  {/* Plate */}
                  <Link
                    href={`/portfolio/${p.slug}`}
                    data-cursor="View"
                    aria-label={`${p.title} — ${p.place}`}
                    className={`group relative block md:col-span-7 ${flip ? "md:order-2" : ""}`}
                  >
                    <div className="img-zoom relative aspect-[16/11] overflow-hidden">
                      <img
                        src={p.img}
                        alt={`${p.title} — ${p.place}`}
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                      {/* plate grading */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                    </div>
                    {/* index chip on the plate */}
                    <span className="absolute bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/40 bg-ink/40 font-serif text-[0.85rem] italic text-ivory backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>

                  {/* Information */}
                  <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
                    <p className="meta !text-taupe">
                      {p.sector} · {p.year}
                    </p>
                    <h3 className="mt-4 font-serif text-[2rem] font-light leading-tight text-ink">
                      {p.title}
                      <span className="serif-italic text-gold"> —</span>
                    </h3>
                    <p className="mt-5 text-[0.88rem] font-light leading-7 text-taupe">
                      {p.overview[0].split(".")[0]}.
                    </p>
                    <p className="meta mt-6 !text-taupe">
                      {p.place} · {p.status}
                    </p>
                    <p className="mt-7">
                      <Link
                        href={`/portfolio/${p.slug}`}
                        className="link-line text-[0.66rem] uppercase tracking-[0.3em] text-ink"
                      >
                        View project
                      </Link>
                    </p>
                  </div>
                </article>
                {i < PROJECTS.length - 1 && <div className="hairline" />}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
