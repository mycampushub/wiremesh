"use client";

import { usePathname } from "next/navigation";
import { MAPS_EMBED, MAPS_LINK, OFFICE_ADDRESS_SHORT } from "@/lib/maps";

/**
 * The studio on the map — a full-width graded strip rendered on every
 * page, sitting directly ABOVE the footer (not inside it), the way the
 * contact page places its map. The /contact route is skipped: it already
 * carries the full "studio on the map" section.
 *
 * The iframe is display-only (pointer-events-none) so wheel-scrolling
 * over it never traps the page; the chip opens the full map.
 */
export default function MapStrip() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <section aria-label="Find the studio" className="relative bg-ink">
      <div className="relative border-y border-ivory/10">
        <iframe
          src={MAPS_EMBED}
          title="Wiremesh Design Studio — Uday Green Garden, Madani Avenue, Dhaka"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none block h-[220px] w-full border-0 grayscale contrast-[0.92] opacity-90 md:h-[260px]"
        />
        {/* grading overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-ink/75" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/55" />
        {/* studio chip */}
        <div className="absolute inset-0 flex items-center">
          <div className="shell flex items-center">
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group pointer-events-auto ml-0 flex items-center gap-4 border border-ivory/15 bg-ink/75 px-6 py-4 backdrop-blur-sm transition-colors duration-500 hover:border-champagne/50"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-champagne"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>
                <span className="block font-serif text-[1.05rem] font-light leading-tight text-ivory">
                  Wiremesh Design Studio
                </span>
                <span className="meta mt-1 block !text-champagne/75">
                  {OFFICE_ADDRESS_SHORT}
                </span>
              </span>
              <span className="meta !text-ivory/55 transition-colors duration-500 group-hover:!text-champagne">
                Open &#8594;
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
