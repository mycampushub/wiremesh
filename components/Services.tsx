"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/services";

const CAPABILITIES = [
  "Turnkey Interior Fit-out",
  "Bespoke Furniture & Cabinetry",
  "Modular Kitchens & Dining",
  "Wardrobes & Walk-in Closets",
  "Vanity & Dressing Suites",
  "Lighting Solutions",
];

/**
 * The studio's services: an index of the five sectors we design for.
 * Hovering a row summons a floating plate that trails the cursor
 * (fine pointers only); each row opens the service's detail page.
 */
export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const plateRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!plateRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    plateRef.current.style.transform = `translate(${x - 160}px, ${y - 210}px)`;
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-espresso py-28 md:py-36"
    >
      {/* floating plate */}
      <div
        ref={plateRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-[420px] w-[320px] transition-opacity duration-500 md:block ${
          active !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="img-zoom relative h-full w-full overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
          {SERVICES.map((s, i) => (
            <img
              key={s.slug}
              src={s.heroImg}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                active === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 border border-white/10" />
        </div>
      </div>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
          <Reveal>
            <p className="eyebrow eyebrow--dark">What the Studio Does</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="meta max-w-sm !text-mist md:text-right">
              Five sectors, one roof — every scope end-to-end.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                href={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="group grid grid-cols-12 items-center gap-x-6 border-t border-ivory/12 py-9 transition-colors duration-500 hover:bg-coffee/60 md:py-10"
              >
                <span className="col-span-2 font-serif text-[1.1rem] italic text-champagne/60 md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-10 font-serif text-[1.7rem] font-light leading-tight text-ivory transition-transform duration-500 group-hover:translate-x-3 md:col-span-4 md:text-[2.1rem]">
                  {s.name}
                </h3>
                <p className="col-span-10 col-start-3 mt-2 max-w-md text-[0.88rem] font-light leading-7 text-mist/80 md:col-span-5 md:col-start-6 md:mt-0">
                  {s.summary}
                </p>
                <span className="col-span-2 col-start-11 hidden items-center justify-end gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-ivory/40 transition-colors duration-500 group-hover:text-champagne md:flex">
                  Explore
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">
                    &#8594;
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-ivory/12" />
        </div>

        {/* Capabilities band */}
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="font-serif text-[1.5rem] font-light leading-snug text-ivory">
              Every sector includes{" "}
              <span className="serif-italic text-champagne">every craft</span>
            </p>
            <p className="mt-4 text-[0.82rem] font-light leading-6 text-mist/70">
              Whichever sector a commission belongs to, the whole studio
              stands behind it — from measurement to the last lamp.
            </p>
          </Reveal>
          <div className="md:col-span-8">
            <ul className="flex flex-wrap gap-3">
              {CAPABILITIES.map((c, i) => (
                <Reveal key={c} delay={i * 0.05} as="li">
                  <span className="inline-block border border-ivory/15 px-5 py-3 text-[0.62rem] font-light uppercase tracking-[0.25em] text-ivory/70 transition-colors duration-500 hover:border-champagne/50 hover:text-champagne">
                    {c}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
