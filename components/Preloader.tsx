"use client";

import { useEffect, useState } from "react";

/**
 * The atelier curtain — monogram, wordmark and a hairline progress
 * rule — holds for three seconds on every full page load, then lifts.
 * (Reduced-motion visitors get a much shorter curtain.)
 */
const HOLD_MS = 3000;

export default function Preloader() {
  const [phase, setPhase] = useState<"hold" | "lift" | "gone">("hold");

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdFor = reduced ? 400 : HOLD_MS;
    const t1 = window.setTimeout(() => {
      setPhase("lift");
      document.documentElement.style.overflow = "";
    }, holdFor);
    const t2 = window.setTimeout(() => setPhase("gone"), holdFor + 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
      style={{ transform: phase === "lift" ? "translateY(-100%)" : "none" }}
    >
      <div className="flex items-baseline gap-[0.6rem] overflow-hidden">
        <span
          className="font-serif text-[4.6rem] leading-none font-light italic text-champagne"
          style={{ animation: "line-rise 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s forwards", transform: "translateY(115%)" }}
        >
          W
        </span>
      </div>
      <p
        className="fade-in-slow mt-4 text-[0.62rem] font-light uppercase tracking-[0.55em] text-mist"
        style={{ animationDelay: "0.25s" }}
      >
        Wiremesh
      </p>
      <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
        <div
          className="h-full w-full origin-left bg-gold"
          style={{
            /* fills across the full hold, arriving just before the lift */
            animation: `fill-line ${HOLD_MS - 150}ms cubic-bezier(0.65,0,0.35,1) forwards`,
          }}
        />
      </div>
      <style>{`@keyframes fill-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </div>
  );
}
