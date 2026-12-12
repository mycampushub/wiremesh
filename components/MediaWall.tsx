"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import GalleryLightbox from "@/components/GalleryLightbox";
import Monogram from "@/components/Monogram";
import { VIDEOS, FRAMES } from "@/lib/media";

/**
 * The studio's media wall — YouTube films above, selected frames
 * below. Empty video IDs render a graceful "film coming soon"
 * plate until the real links arrive; frames open the full-screen
 * gallery exactly like the project galleries do.
 */
export default function MediaWall() {
  const [view, setView] = useState<number | null>(null);

  return (
    <>
      {/* ── Films ─────────────────────────────────────────── */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="eyebrow">Films</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display-2 mt-6 text-ink">
                  The studio <span className="serif-italic text-gold">in motion</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="meta max-w-xs !text-taupe">
                Walk-throughs and commissions in motion — posted here first.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {VIDEOS.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08}>
                <div className="border border-ink/10 bg-parchment p-2 shadow-[0_30px_60px_-35px_rgba(23,18,14,0.35)]">
                  <div className="relative aspect-video overflow-hidden">
                    {v.id ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                        title={v.title}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    ) : (
                      /* Placeholder plate — one drop-in ID away from a player */
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-espresso">
                        <Monogram size="lg" tone="champagne" className="border-champagne/45" />
                        <p className="font-serif text-[1.15rem] font-light italic text-ivory/80">
                          Film coming soon
                        </p>
                        <p className="meta !text-mist/60">{v.note}</p>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-4 font-serif text-[1.15rem] font-light leading-snug text-ink">
                  {v.title}
                </p>
                <p className="meta mt-2 !text-taupe">{v.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Frames ───────────────────────────────────────── */}
      <section className="hairline bg-parchment py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="eyebrow">Frames</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display-2 mt-6 text-ink">
                  Selected <span className="serif-italic text-gold">stills</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="meta max-w-xs !text-taupe">
                Click any frame to open the gallery — slide through them all.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {FRAMES.map((f, i) => (
              <Reveal key={f.src} delay={(i % 4) * 0.06}>
                <button
                  type="button"
                  onClick={() => setView(i)}
                  aria-label={`Open gallery at: ${f.caption}`}
                  className="img-zoom group relative block aspect-[4/3] w-full overflow-hidden"
                >
                  <img
                    src={f.src}
                    alt={f.caption}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <p className="pointer-events-none absolute inset-x-3 bottom-3 text-left text-[0.6rem] font-light uppercase tracking-[0.2em] text-ivory opacity-0 transition-opacity duration-700 group-hover:opacity-95">
                    {f.project ?? f.caption}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-screen frames gallery */}
      {view !== null && (
        <GalleryLightbox
          items={FRAMES}
          index={view}
          title="Selected frames"
          onClose={() => setView(null)}
        />
      )}
    </>
  );
}
