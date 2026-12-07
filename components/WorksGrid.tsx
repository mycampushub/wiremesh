"use client";

import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/lib/projects";

/** The full asymmetric portfolio grid — top spacing is carried by the
    section's own vertical padding. */
export default function WorksGrid() {
  return (
    <div className="grid gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-4">
      {PROJECTS.map((w, i) => (
        <ProjectCard
          key={w.slug}
          project={w}
          index={i}
          className={`${w.span} ${w.offset ?? ""}`}
        />
      ))}
    </div>
  );
}
