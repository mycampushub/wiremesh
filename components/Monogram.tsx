import type { CSSProperties } from "react";

type MonogramSize = "xs" | "sm" | "md" | "lg";
type MonogramTone = "gold" | "champagne" | "ink";

const SIZES: Record<MonogramSize, { disc: string; glyph: string }> = {
  xs: { disc: "h-[18px] w-[18px]", glyph: "text-[0.55rem]" },
  sm: { disc: "h-7 w-7", glyph: "text-[0.72rem]" },
  md: { disc: "h-9 w-9", glyph: "text-[0.95rem]" },
  lg: { disc: "h-16 w-16", glyph: "text-[1.6rem]" },
};

const TONES: Record<MonogramTone, { border: string; glyph: string }> = {
  gold: { border: "border-gold/55", glyph: "text-gold" },
  champagne: { border: "border-champagne/55", glyph: "text-champagne" },
  ink: { border: "border-ink/35", glyph: "text-ink" },
};

type MonogramProps = {
  size?: MonogramSize;
  tone?: MonogramTone;
  className?: string;
  /** transition on hover (opt-in) */
  hover?: boolean;
  style?: CSSProperties;
};

/**
 * The studio's branded mark — a thin ring enclosing the italic serif
 * "W" of the wordmark, like a brass seal. Used wherever a decorative
 * accent is needed (list bullets, separators, ratings, seals) in
 * place of generic star glyphs.
 */
export default function Monogram({
  size = "sm",
  tone = "gold",
  className = "",
  hover = false,
  style,
}: MonogramProps) {
  const s = SIZES[size];
  const t = TONES[tone];
  return (
    <span
      aria-hidden="true"
      style={style}
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full border ${s.disc} ${t.border} ${s.glyph} ${t.glyph} ${
        hover
          ? "transition-colors duration-500 group-hover:border-gold group-hover:text-gold"
          : ""
      } ${className}`}
    >
      <span className="font-serif font-light italic leading-none">W</span>
    </span>
  );
}
