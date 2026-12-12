"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import GalleryLightbox from "./GalleryLightbox";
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
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const gallery = project.gallery.length
    ? project.gallery
    : [{ src: project.img, caption: project.title }];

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
          <Link href="/projects" className="link-line">
            ← All Projects
          </Link>
          <Link href={`/projects/${next.slug}`} className="link-line">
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

      {/* Gallery — e-commerce style: one main plate, every image of
          the project listed beneath it; thumbnails swap the plate,
          clicking the plate opens the full-screen gallery. */}
      <section className="bg-ivory pb-24 pt-10 md:pt-14">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <p className="eyebrow">The Gallery</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="meta !text-taupe">
                {gallery.length} images — click to view full screen
              </p>
            </Reveal>
          </div>

          {/* Main plate */}
          <Reveal delay={0.05}>
            <div
              role="button"
              tabIndex={0}
              aria-label="Open full-screen gallery"
              onClick={() => setZoom(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoom(true);
                }
              }}
              className="group relative mt-8 aspect-[16/10] w-full cursor-zoom-in overflow-hidden"
            >
              <img
                key={gallery[active].src}
                src={gallery[active].src}
                alt={gallery[active].caption}
                className="h-full w-full object-cover"
                style={{ animation: "fade-in 0.4s ease-out both" }}
                loading="lazy"
              />
              {/* grading + hint chip */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/50 bg-ink/40 text-ivory backdrop-blur-sm transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M11 8v6M8 11h6M21 21l-4.35-4.35" />
                </svg>
              </span>
            </div>
          </Reveal>
          <p className="meta mt-3 !text-taupe">
            Fig. {roman(active)} — {gallery[active].caption}
          </p>

          {/* Thumbnail rail */}
          <div className="no-scrollbar mt-6 flex items-center gap-3 overflow-x-auto pb-2">
            {gallery.map((g, gi) => (
              <button
                key={g.src + gi}
                type="button"
                onClick={() => setActive(gi)}
                aria-label={`Show image ${gi + 1} of ${gallery.length}`}
                aria-current={gi === active}
                className={`h-16 w-24 shrink-0 overflow-hidden border transition-all duration-500 md:h-[4.75rem] md:w-[7rem] ${
                  gi === active
                    ? "border-gold opacity-100"
                    : "border-ink/15 opacity-60 hover:opacity-100 hover:border-gold/50"
                }`}
              >
                <img
                  src={g.src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  draggable={false}
                />
              </button>
            ))}
          </div>

          {/* Full-screen gallery */}
          {zoom && (
            <GalleryLightbox
              items={gallery}
              index={active}
              title={project.title}
              onClose={() => setZoom(false)}
              onNavigate={setActive}
            />
          )}

          <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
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
        href={`/projects/${next.slug}`}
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
