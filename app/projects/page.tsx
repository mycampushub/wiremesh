import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import WorksGrid from "@/components/WorksGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Wiremesh Design Studio — private residences in Dhaka, designed, built and lit under one roof. Browse each project's image gallery.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Projects"
        title={
          <>
            A collection of <span className="serif-italic text-champagne">quiet</span> statements
          </>
        }
        intro="Selected residence projects in and around Dhaka — each drawn, built and lit under one roof. Open any gallery; every image of every project is waiting there."
        img="/images/dining-glass.jpg"
        meta="Selected Projects · 2026 — Dhaka"
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="shell">
          <WorksGrid />

          <div className="hairline mt-24 flex flex-wrap items-center justify-between gap-6 pt-10">
            <p className="font-serif text-[1.8rem] font-light text-ink">
              Your room could be <span className="serif-italic text-gold">next.</span>
            </p>
            <Link
              href="/contact"
              className="link-line text-[0.68rem] uppercase tracking-[0.3em] text-ink"
            >
              Begin something enduring
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
