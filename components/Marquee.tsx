import Monogram from "./Monogram";

type MarqueeProps = {
  items?: string[];
  dark?: boolean;
};

const DEFAULT_ITEMS = [
  "Interior Fit-out",
  "Bespoke Furniture",
  "Modular Kitchens",
  "Walk-in Wardrobes",
  "Lighting Solutions",
  "Gypsum & Finishes",
  "House & Office",
];

/** A slow brass-diamonded ticker — ivory or espresso variant. */
export default function Marquee({ items = DEFAULT_ITEMS, dark = false }: MarqueeProps) {
  return (
    <div
      className={`border-y py-5 ${
        dark ? "hairline--dark border-ivory/10 bg-espresso" : "border-ink/10 bg-ivory"
      }`}
      aria-hidden="true"
    >
      <div className="marquee">
        {[0, 1].map((dup) => (
          <div className="marquee__track" key={dup}>
            {items.map((item) => (
              <span
                key={item}
                className={`flex items-center gap-12 whitespace-nowrap text-[0.72rem] font-light uppercase tracking-[0.35em] ${
                  dark ? "text-mist/80" : "text-ink/70"
                }`}
              >
                {item}
                <Monogram size="xs" tone="gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
