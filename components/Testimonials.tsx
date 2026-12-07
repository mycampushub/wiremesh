"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

/**
 * ── Draft quotations ────────────────────────────────────────────
 * These lines are placeholders written for launch. Replace them with
 * the studio's real client words (or Facebook recommendations) as
 * they become available — the carousel structure will hold any
 * number of quotes.
 * ─────────────────────────────────────────────────────────────────
 */
const TESTIMONIALS = [
  {
    quote:
      "One studio, one team, one promise kept — the drawings we approved in spring became the rooms we live in this winter. Nothing was left between trades, and nothing was left to chance.",
    who: "Homeowner",
    from: "Bashundhara R/A Residence · Dhaka",
  },
  {
    quote:
      "The wardrobe alone was worth the commission — glass, light and joinery composed like a boutique. The rest of the home simply followed it.",
    who: "Private Client",
    from: "Banani DOHS Residence · Dhaka",
  },
  {
    quote:
      "They listened more than they talked. The concept they brought back felt like the house we had been trying to describe to people for years.",
    who: "Family",
    from: "Duplex Residence · Barishal",
  },
  {
    quote:
      "Deadlines held, the site kept clean, every decision explained before it cost anything. The calmest construction experience we have had in Dhaka.",
    who: "Homeowner",
    from: "Dhanmondi 7A Residence · Dhaka",
  },
  {
    quote:
      "The office floor they built for us works as quietly as it looks — joinery, lighting, acoustics, all of it resolved before we moved a single desk.",
    who: "Corporate Client",
    from: "Gulshan Avenue Corporate Office · Dhaka",
  },
  {
    quote:
      "From the first sketch to the final brass handle, one team answered for everything. We never once had to chase a contractor ourselves.",
    who: "Homeowner",
    from: "Uttara Residence · Dhaka",
  },
];

const AUTO_MS = 7000;

/** A five-pointed rating star — champagne, filled. */
function Stars({ count = 5, size = 13 }: { count?: number; size?: number }) {
  return (
    <span className="flex items-center gap-[0.4rem]" role="img" aria-label="Rated five out of five">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="currentColor"
          aria-hidden="true"
          className="text-champagne"
        >
          <path d="M12 2.6l2.83 5.92 6.47.77-4.79 4.51 1.26 6.4L12 17.02l-5.77 3.18 1.26-6.4-4.79-4.51 6.47-.77z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * The review wall — a horizontal, snap-scrolling rail of quote cards
 * over an espresso plate, with an aggregate rating seal in the
 * header. Draggable, swipeable, arrow-key navigable; auto-advances
 * gently, pausing on hover, focus or manual use.
 */
export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const lastManual = useRef(0);
  const reduced = useRef(false);
  const drag = useRef<{ x: number; sl: number } | null>(null);

  // Scroll tracking → index + progress hairline
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? track.scrollLeft / max : 0);
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const target = track.scrollLeft + pad + 2;
      let best = 0;
      Array.from(track.children).forEach((c, i) => {
        if ((c as HTMLElement).offsetLeft <= target) best = i;
      });
      setIdx(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToCard = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({
      left: card.offsetLeft - pad,
      behavior: reduced.current ? "auto" : "smooth",
    });
  };

  const go = (d: number) => {
    const track = trackRef.current;
    if (!track) return;
    const n = track.children.length;
    const next = Math.min(Math.max(idx + d, 0), n - 1);
    lastManual.current = Date.now();
    scrollToCard(next);
  };

  // Gentle auto-advance — suppressed after manual use, while hovered or
  // focused, and under prefers-reduced-motion.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (Date.now() - lastManual.current < AUTO_MS + 1500) return;
      const track = trackRef.current;
      if (!track) return;
      const n = track.children.length;
      scrollToCard(idx + 1 >= n ? 0 : idx + 1);
    }, AUTO_MS);
    return () => window.clearInterval(t);
  }, [paused, idx]);

  // ── Desktop drag panning (touch pans natively) ──
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    lastManual.current = Date.now();
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { x: e.clientX, sl: track.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track) return;
    track.scrollLeft = d.sl - (e.clientX - d.x);
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* capture already released */
      }
    }
    drag.current = null;
  };

  const n = TESTIMONIALS.length;

  return (
    <section
      className="relative overflow-hidden bg-espresso py-24 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* The wall: faint hairline columns + a champagne wash top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(244,240,232,0.05) 0 1px, transparent 1px 118px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_65%_at_18%_0%,rgba(195,166,120,0.07),transparent_62%)]"
      />

      {/* ── Header: editorial heading + aggregate rating seal ── */}
      <div className="shell relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-10">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow eyebrow--dark">Testimonials</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mt-6 text-ivory">
                Heard after <span className="serif-italic text-champagne">handover</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-[0.9rem] font-light leading-7 text-mist/80">
                The measure of a turnkey studio is what clients say once the
                dust has settled — a few words from the houses we have dressed.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="flex items-center gap-6 border-l border-ivory/15 pl-8 md:pl-10">
              <p className="font-serif text-[3.9rem] font-light leading-none text-champagne">
                5.0
              </p>
              <div>
                <Stars size={16} />
                <p className="meta mt-3 !text-mist/70">
                  Rated across projects delivered
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── The review rail — full-bleed, peeking cards, drag + snap ── */}
      <Reveal delay={0.12}>
        <div className="relative mt-14">
          <div
            ref={trackRef}
            role="region"
            aria-label="Client testimonials carousel"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onWheel={() => (lastManual.current = Date.now())}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="no-scrollbar flex cursor-grab snap-x snap-mandatory select-none items-start gap-6 overflow-x-auto scroll-smooth px-6 pb-4 pt-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne/40 active:cursor-grabbing md:gap-7 md:px-[max(1.5rem,calc((100vw-1500px)/2+4.5rem))] md:[scroll-padding-left:max(1.5rem,calc((100vw-1500px)/2+4.5rem))]"
          >
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.who + t.from}
                className={`relative flex w-[min(82vw,340px)] flex-none snap-start flex-col border border-ivory/12 bg-coffee/60 p-8 backdrop-blur-[2px] transition-colors duration-500 hover:border-champagne/30 md:min-h-[352px] md:p-9 md:w-[390px] ${
                  i % 2 ? "md:mt-9" : ""
                }`}
              >
                {/* ghost numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-5 select-none font-serif text-[2.4rem] font-light italic leading-none text-champagne/15"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* oversized quotation mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-7 top-9 select-none font-serif text-[3.6rem] leading-[0.5] text-champagne/25"
                >
                  &ldquo;
                </span>

                <div className="relative flex-1 pb-8 pl-1 pt-7">
                  <Stars />
                  <blockquote className="mt-5 font-serif text-[1.02rem] font-light italic leading-[1.8] text-ivory/90">
                    {t.quote}
                  </blockquote>
                </div>

                <figcaption className="border-t border-ivory/10 pt-6">
                  <p className="text-[0.74rem] font-light uppercase tracking-[0.3em] text-champagne">
                    {t.who}
                  </p>
                  <p className="meta mt-2 !text-mist/60">{t.from}</p>
                </figcaption>
              </figure>
            ))}

            {/* Trailing spacer — lets the last card reach the left rail */}
            <span
              aria-hidden="true"
              className="w-[max(1.5rem,calc(100vw-82vw-3rem))] flex-none md:w-[calc(100vw-502px)]"
            />
          </div>

          {/* edge fades for the peek */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-14 bg-gradient-to-r from-espresso/70 to-transparent md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-14 bg-gradient-to-l from-espresso/70 to-transparent md:block"
          />
        </div>
      </Reveal>

      {/* ── Controls: counter · progress · arrows ── */}
      <div className="shell relative z-10 mt-6">
        <div className="flex items-center gap-6 md:gap-10">
          <span className="meta !text-mist/60 tabular-nums">
            {String(idx + 1).padStart(2, "0")}
            <span className="mx-2 text-champagne/60">/</span>
            {String(n).padStart(2, "0")}
          </span>

          {/* progress hairline */}
          <span className="h-px flex-1 overflow-hidden bg-ivory/10">
            <span
              className="block h-full w-full origin-left bg-champagne/80"
              style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }}
            />
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/70 transition-all duration-500 hover:border-champagne/60 hover:text-champagne"
            >
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/70 transition-all duration-500 hover:border-champagne/60 hover:text-champagne"
            >
              <span aria-hidden="true">&#8594;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
