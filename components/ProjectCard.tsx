"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
  ratio?: string;
};

/** A single portfolio plate: zoom-on-hover image, number, title, meta. */
export default function ProjectCard({ project, index, className = "", ratio }: ProjectCardProps) {
  const r = ratio ?? project.ratio;
  return (
    <Reveal delay={(index % 2) * 0.1} className={`group ${className}`}>
      <Link
        href={`/portfolio/${project.slug}`}
        data-cursor="View"
        className="img-zoom relative block w-full"
        aria-label={`${project.title} — ${project.place}`}
      >
        <div className={`${r} overflow-hidden`}>
          <img src={project.img} alt={`${project.title} — ${project.place}`} loading="lazy" />
        </div>
        {/* plate grading */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* arrow chip */}
        <span className="pointer-events-none absolute right-5 top-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full border border-ivory/0 text-ivory opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 group-hover:border-ivory/50 group-hover:bg-ink/40 backdrop-blur-sm">
          &#8599;
        </span>
      </Link>
      <div className="mt-5 flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
        <p className="font-serif text-[1.45rem] font-light leading-tight text-ink transition-colors duration-500">
          <span className="mr-3 align-super text-[0.6rem] tracking-[0.2em] text-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.title}
        </p>
        <p className="meta whitespace-nowrap !text-taupe">
          {project.place} · {project.year}
        </p>
      </div>
    </Reveal>
  );
}
