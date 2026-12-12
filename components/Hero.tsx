"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/**
 * Full-bleed hero: cinematic plate with slow ken-burns entrance,
 * scroll parallax, staggered serif headline and a quiet scroll cue.
 */
export default function Hero() {
  const plateRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        const p = Math.min(y / vh, 1);
        if (plateRef.current) {
          plateRef.current.style.transform = `translateY(${p * 18}%) scale(${1 + p * 0.06})`;
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${p * -8}%)`;
          contentRef.current.style.opacity = `${Math.max(1 - p * 1.4, 0)}`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
      {/* Plate */}
      <div ref={plateRef} className="absolute inset-0 will-change-transform">
        <div className="hero-plate h-full w-full">
          <img
            src="/images/living-arch.jpg"
            alt="Cream living room with three backlit arched niches, marble table and bouclé seating — Wiremesh Interior Design Studio, Dhaka"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
      </div>
      {/* Cinematic grading */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/80" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_40%,rgba(23,18,14,0.5)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_52%,rgba(23,18,14,0.38)_0%,transparent_75%)]" />

      {/* Side annotations */}
      <div className="fade-in-slow absolute bottom-40 left-8 hidden md:block lg:left-14" style={{ animationDelay: "0.75s" }}>
        <p className="text-[0.62rem] font-light uppercase tracking-[0.45em] text-ivory/60 [writing-mode:vertical-rl]">
          Dhaka — Bangladesh
        </p>
      </div>
      <div className="fade-in-slow absolute bottom-40 right-8 hidden md:block lg:right-14" style={{ animationDelay: "0.75s" }}>
        <p className="text-[0.62rem] font-light uppercase tracking-[0.45em] text-ivory/60 [writing-mode:vertical-rl]">
          23.8103° N, 90.4125° E
        </p>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <p className="mask-line mb-8">
          <span style={{ animationDelay: "0.55s" }}>
            <span className="eyebrow eyebrow--dark !text-champagne !text-[0.58rem] !tracking-[0.28em] sm:!text-[0.66rem] sm:!tracking-[0.42em] [text-shadow:0_1px_14px_rgba(23,18,14,0.75)]">
              Interior Design Studio · Dhaka
            </span>
          </span>
        </p>

        <h1 className="display-1 text-ivory">
          <span className="mask-line">
            <span style={{ animationDelay: "0.68s" }}>The Art of</span>
          </span>
          <span className="mask-line">
            <span style={{ animationDelay: "0.82s" }}>
              <span className="serif-italic text-champagne">Quiet</span> Luxury
            </span>
          </span>
        </h1>

        <p
          className="fade-in-slow mt-9 max-w-xl text-[0.95rem] font-light leading-8 text-ivory/80 [text-shadow:0_1px_10px_rgba(23,18,14,0.6)]"
          style={{ animationDelay: "1.0s" }}
        >
          Bespoke luxury with understated confidence — interiors for
          residences, offices, showrooms, hotels and restaurants, composed
          from organic textures and delivered turnkey. Dhaka · Bangladesh.
        </p>

        <div
          className="fade-in-slow mt-11 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "1.15s" }}
        >
          <Link href="/projects" className="btn btn-solid">
            View the Projects
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Book a Consultation
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="fade-in-slow absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        style={{ animationDelay: "1.3s" }}
      >
        <span className="text-[0.6rem] font-light uppercase tracking-[0.4em] text-ivory/40">
          Scroll
        </span>
        <span className="scroll-cue" />
      </div>
    </section>
  );
}
