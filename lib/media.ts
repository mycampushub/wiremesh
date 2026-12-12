import type { GalleryItem } from "@/lib/projects";

/**
 * The studio's media wall.
 *
 * ── YouTube videos ────────────────────────────────────────────
 * VIDEOS below are ready for real YouTube embeds — set each
 * entry's `id` to the video's YouTube ID (the part of the link
 * after watch?v=) and it will render as a full 16:9 player.
 * Entries with an empty id render a graceful "film coming soon"
 * plate, so the page never breaks while the links arrive.
 * ──────────────────────────────────────────────────────────────
 */
export type MediaVideo = {
  /** YouTube video ID — e.g. "dQw4w9WgXcQ" from watch?v=dQw4w9WgXcQ */
  id: string;
  title: string;
  note: string;
};

export const VIDEOS: MediaVideo[] = [
  {
    id: "",
    title: "Bashundhara R/A Residence — the walk-through",
    note: "Film of the finished rooms, room by room",
  },
  {
    id: "",
    title: "From drawing to handover — a commission in motion",
    note: "Site, factory and fit-out — how one team delivers",
  },
];

/** The frames — selected stills from the studio's projects. */
export const FRAMES: (GalleryItem & { project?: string })[] = [
  { src: "/images/living-arch.jpg", caption: "Three backlit arch niches — Dhanmondi Residence", project: "Dhanmondi Residence" },
  { src: "/images/living-sofa.jpg", caption: "The library wall & glass partition — Bashundhara R/A Residence", project: "Bashundhara R/A Residence" },
  { src: "/images/screen-kitchen.jpg", caption: "Laser-cut steel screen between hall & kitchen — Gulshan Avenue Residence", project: "Gulshan Avenue Residence" },
  { src: "/images/walk-in-closet.jpg", caption: "The glass-fronted walk-in wardrobe — Banani DOHS Residence", project: "Banani DOHS Residence" },
  { src: "/images/kitchen-island.jpg", caption: "Stone island & fluted panels — Bashundhara R/A Residence", project: "Bashundhara R/A Residence" },
  { src: "/images/dining-glass.jpg", caption: "Glass table & lit sideboard — Gulshan Avenue Residence", project: "Gulshan Avenue Residence" },
  { src: "/images/living-tv-wall.jpg", caption: "Joinery media wall & library — Banani DOHS Residence", project: "Banani DOHS Residence" },
  { src: "/images/living-media-wall.jpg", caption: "Slat joinery & shelving — Dhanmondi Residence", project: "Dhanmondi Residence" },
  { src: "/images/vanity-corner.jpg", caption: "Marble vanity & arch mirror — Banani DOHS Residence", project: "Banani DOHS Residence" },
  { src: "/images/home-office.jpg", caption: "The study — desk, cabinetry & track lighting — Dhanmondi Residence", project: "Dhanmondi Residence" },
  { src: "/images/kitchen-blue.jpg", caption: "Lacquered cabinetry & green stone — Gulshan Avenue Residence", project: "Gulshan Avenue Residence" },
  { src: "/images/screen-dining.jpg", caption: "Screen, marble shelf & pendants — Gulshan Avenue Residence", project: "Gulshan Avenue Residence" },
];
