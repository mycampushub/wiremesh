"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/projects";

type GalleryLightboxProps = {
  /** The images of one project (or media wall). */
  items: GalleryItem[];
  /** Index the viewer opens on. */
  index: number;
  /** Shown in the top bar while browsing. */
  title?: string;
  onClose: () => void;
  onNavigate?: (i: number) => void;
};

/**
 * The full-screen gallery — a plate of glass over the whole site:
 * one large image, caption + counter, arrows, a thumbnail rail,
 * drag/swipe panning, arrow-key navigation and Escape to close.
 * Body scroll is locked while it is open.
 */
export default function GalleryLightbox({
  items,
  index,
  title,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const [i, setI] = useState(Math.max(0, Math.min(index, items.length - 1)));
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number } | null>(null);
  const n = items.length;

  const go = useCallback(
    (d: number) => {
      setI((prev) => (prev + d + n) % n);
    },
    [n]
  );

  const jump = useCallback(
    (next: number) => {
      setI(Math.max(0, Math.min(next, n - 1)));
    },
    [n]
  );

  // Keyboard: ← → navigate, Escape closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Lock body scroll while the glass is up.
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev ?? "";
    };
  }, []);

  // Keep the active thumbnail in view.
  useEffect(() => {
    const rail = railRef.current;
    const thumb = rail?.children[i] as HTMLElement | undefined;
    if (rail && thumb) {
      const left = thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2;
      rail.scrollTo({ left, behavior: "smooth" });
    }
  }, [i]);

  // Notify parent (so detail pages can sync their own thumbnail rail).
  useEffect(() => {
    onNavigate?.(i);
  }, [i, onNavigate]);

  // ── Drag / swipe panning (mouse + touch) ──
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX };
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
  };

  const current = items[i];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} — image gallery` : "Image gallery"}
      className="fixed inset-0 z-[140] flex flex-col bg-ink/97 backdrop-blur-md"
      style={{ animation: "fade-in 0.35s ease-out both" }}
    >
      {/* ── Top bar: title · counter · close ── */}
      <div className="relative z-10 flex items-center justify-between gap-6 border-b border-ivory/10 px-5 py-4 md:px-8">
        <div className="min-w-0">
          {title && (
            <p className="truncate font-serif text-[1.05rem] font-light text-ivory/90">
              {title}
            </p>
          )}
          <p className="meta mt-1 !text-mist/70 tabular-nums">
            {String(i + 1).padStart(2, "0")}
            <span className="mx-1.5 text-champagne/60">/</span>
            {String(n).padStart(2, "0")}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          autoFocus
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory/70 transition-all duration-500 hover:border-champagne/60 hover:text-champagne"
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* ── The plate: image with drag/swipe + arrows ── */}
      <div
        className="relative flex min-h-0 flex-1 touch-pan-y select-none items-center justify-center px-4 py-6 md:px-6"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
      >
        {n > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-ink/60 text-ivory/80 backdrop-blur-sm transition-all duration-500 hover:border-champagne/60 hover:text-champagne md:left-6"
          >
            <span aria-hidden="true">&#8592;</span>
          </button>
        )}

        <figure
          key={i}
          className="flex max-h-full flex-col items-center gap-4"
          style={{ animation: "fade-in 0.4s ease-out both" }}
        >
          <img
            src={current.src}
            alt={current.caption}
            className="max-h-[62vh] w-auto max-w-full object-contain shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:max-h-[64vh]"
            draggable={false}
          />
          <figcaption className="meta max-w-2xl text-center !text-mist/80">
            {current.caption}
          </figcaption>
        </figure>

        {n > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-ink/60 text-ivory/80 backdrop-blur-sm transition-all duration-500 hover:border-champagne/60 hover:text-champagne md:right-6"
          >
            <span aria-hidden="true">&#8594;</span>
          </button>
        )}
      </div>

      {/* ── Thumbnail rail ── */}
      {n > 1 && (
        <div className="relative z-10 border-t border-ivory/10 px-4 py-4 md:px-6">
          <div
            ref={railRef}
            className="no-scrollbar flex items-center gap-3 overflow-x-auto"
          >
            {items.map((t, ti) => (
              <button
                key={t.src + ti}
                type="button"
                onClick={() => jump(ti)}
                aria-label={`View image ${ti + 1} of ${n}`}
                aria-current={ti === i}
                className={`group relative h-14 w-20 shrink-0 overflow-hidden border transition-all duration-500 md:h-[4.5rem] md:w-28 ${
                  ti === i
                    ? "border-champagne opacity-100"
                    : "border-ivory/15 opacity-55 hover:opacity-90"
                }`}
              >
                <img
                  src={t.src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}
