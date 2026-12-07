"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { PROJECTS } from "@/lib/projects";
import type { Project } from "@/lib/projects";

/** Roman numerals for gallery figure captions (I–XII). */
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const roman = (n: number) => ROMAN[n] ?? String(n + 1);

type ProjectDetailProps = {
  project: Project;
  next: Project;
};

/**
 * A single commission: hero plate, meta grid, overview,
 * gallery, materials, optional quote, and next-project banner.
 */
export default function ProjectDetail({ project, next }: ProjectDetailProps) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);

  return (
    <article>
      {/* Hero plate */}
      <section className="relative flex h-[68vh] min-h-[520px] items-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <img
            src={project.img}
            alt={`${project.title} — ${project.place}`}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/35 to-ink/85" />

        <div className="shell relative z-10 pb-14 pt-32 md:pb-20">
          <p className="eyebrow eyebrow--dark !text-champagne [text-shadow:0_1px_14px_rgba(23,18,14,0.7)]">
            Project {String(idx + 1).padStart(2, "0")} · {project.sector}
          </p>
          <h1 className="display-2 mt-6 text-ivory [text-shadow:0_2px_22px_rgba(23,18,14,0.55)]">{project.title}</h1>
          <p className="mt-4 text-[0.72rem] font-light uppercase tracking-[0.35em] text-ivory/70 [text-shadow:0_1px_10px_rgba(23,18,14,0.65)]">
            {project.place} · {project.year}
          </p>
        </div>

        <p className="absolute bottom-6 right-6 hidden text-[0.62rem] font-light uppercase tracking-[0.4em] text-ivory/45 md:right-14 md:block">
          {project.scope}
        </p>
      </section>

      {/* Nav row */}
      <div className="hairline border-b border-ink/10">
        <div className="shell flex items-center justify-between py-5 text-[0.64rem] font-light uppercase tracking-[0.3em] text-ink/60">
          <Link href="/portfolio" className="link-line">
            ← All Works
          </Link>
          <Link href={`/portfolio/${next.slug}`} className="link-line">
            {next.title} →
          </Link>
        </div>
      </div>

      {/* Meta grid */}
      <section className="bg-ivory py-16 md:py-20">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-5">
          {[
            ["Location", project.place],
            ["Sector", project.sector],
            ["Scope", project.scope],
            ["Client", project.client],
            ["Status", project.status],
          ].map(([label, value]) => (
            <Reveal key={label}>
              <p className="meta !text-gold">{label}</p>
              <p className="mt-3 text-[0.92rem] font-light leading-6 text-ink">{value}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="hairline bg-ivory pb-6 pt-16 md:pt-20">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">The Project</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-3 mt-5 text-ink">
                {project.title},{" "}
                <span className="serif-italic text-gold">in brief</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            {project.overview.map((para, i) => (
              <Reveal key={i} delay={0.12 + i * 0.08}>
                <p className="body-lead mb-5 max-w-2xl">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ivory pb-24 pt-10 md:pt-14">
        <div className="shell">
          <Reveal className="img-zoom group aspect-[16/10] w-full">
            <img
              src={project.gallery[0].src}
              alt={project.gallery[0].caption}
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="meta mt-3 mb-10 !text-taupe">Fig. I — {project.gallery[0].caption}</p>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-2">
            {project.gallery.slice(1).map((g, i) => (
              <Reveal key={g.src} delay={i * 0.08} className="group">
                <div className="img-zoom aspect-[4/5] w-full">
                  <img src={g.src} alt={g.caption} loading="lazy" />
                </div>
                <p className="meta mt-3 !text-taupe">
                  Fig. {roman(i + 1)} — {g.caption}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="hairline bg-parchment py-14">
        <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="eyebrow">Materials of Note</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[0.82rem] font-light uppercase tracking-[0.25em] text-ink/70">
              {project.materials.join(" · ")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quote */}
      {project.quote && (
        <section className="bg-parchment py-16">
          <div className="shell flex flex-col items-center text-center">
            <Reveal>
              <span className="font-serif text-[3rem] leading-none text-champagne/50">“</span>
              <blockquote className="mt-2 max-w-2xl font-serif text-[1.5rem] font-light italic leading-[1.5] text-ink/90 md:text-[1.8rem]">
                {project.quote.text}
              </blockquote>
              <p className="meta mt-6 !text-taupe">— {project.quote.name}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Next project */}
      <Link
        href={`/portfolio/${next.slug}`}
        data-cursor="Next"
        className="group block bg-ink py-20 text-center transition-colors duration-700 hover:bg-espresso"
      >
        <p className="eyebrow eyebrow--dark">Next Project</p>
        <p className="display-3 mt-5 px-6 text-ivory transition-transform duration-700 group-hover:translate-x-2">
          {next.title}
        </p>
        <p className="meta mt-4 !text-mist/70">
          {next.place} · {next.year}
        </p>
      </Link>
    </article>
  );
}
