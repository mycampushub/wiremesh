"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import GalleryLightbox from "./GalleryLightbox";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
  ratio?: string;
};

/**
 * A single project plate: main image with a thumbnail rail of the
 * project's full gallery beneath it — e-commerce style. Clicking
 * the main image or any thumbnail opens the full-screen gallery,
 * where every image can be browsed by sliding, arrows or the rail.
 * The title row still opens the project's own page.
 */
export default function ProjectCard({ project, index, className = "", ratio }: ProjectCardProps) {
  const r = ratio ?? project.ratio;
  const [view, setView] = useState<number | null>(null);
  const gallery = project.gallery.length
    ? project.gallery
    : [{ src: project.img, caption: project.title }];

  return (
    <Reveal delay={(index % 2) * 0.1} className={`group ${className}`}>
      {/* Main plate — opens the gallery */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`Open image gallery — ${project.title}`}
        onClick={() => setView(0)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setView(0);
          }
        }}
        className="img-zoom relative block w-full cursor-pointer"
      >
        <div className={`${r} overflow-hidden`}>
          <img
            src={project.img}
            alt={`${project.title} — ${project.place}`}
            loading="lazy"
          />
        </div>
        {/* plate grading */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* gallery chip */}
        <span className="pointer-events-none absolute right-5 top-5 flex translate-y-3 items-center justify-center gap-2 rounded-full border border-ivory/0 px-4 py-2 text-[0.6rem] font-light uppercase tracking-[0.25em] text-ivory opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 group-hover:border-ivory/50 group-hover:bg-ink/40 backdrop-blur-sm">
          Gallery · {gallery.length}
        </span>
      </div>

      {/* Thumbnail rail — every image of the project */}
      {gallery.length > 1 && (
        <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {gallery.map((g, gi) => (
            <button
              key={g.src + gi}
              type="button"
              onClick={() => setView(gi)}
              aria-label={`View image ${gi + 1} of ${gallery.length} — ${project.title}`}
              className="h-12 w-[4.5rem] shrink-0 overflow-hidden border border-ink/10 opacity-80 transition-all duration-500 hover:border-gold/70 hover:opacity-100 md:h-14 md:w-[5.25rem]"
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
      )}

      {/* Title row — opens the project's page */}
      <div className="mt-5 flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
        <Link href={`/projects/${project.slug}`} className="font-serif text-[1.45rem] font-light leading-tight text-ink transition-colors duration-500">
          <span className="mr-3 align-super text-[0.6rem] tracking-[0.2em] text-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.title}
        </Link>
        <p className="meta whitespace-nowrap !text-taupe">
          {project.place} · {project.year}
        </p>
      </div>
      <p className="mt-3">
        <Link
          href={`/projects/${project.slug}`}
          className="link-line text-[0.64rem] uppercase tracking-[0.3em] text-ink"
        >
          View project
        </Link>
      </p>

      {/* Full-screen gallery */}
      {view !== null && (
        <GalleryLightbox
          items={gallery}
          index={view}
          title={project.title}
          onClose={() => setView(null)}
        />
      )}
    </Reveal>
  );
}
