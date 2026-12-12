import Link from "next/link";
import SocialRow from "./SocialIcons";
import { MAPS_LINK, OFFICE_ADDRESS, FACTORY_ADDRESS } from "@/lib/maps";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

/**
 * Closing spread: brand columns, social row and a quiet colophon.
 * The map strip that accompanies the footer on every page lives in
 * <MapStrip />, rendered just above this component in the layout.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-24">
      <div className="shell relative z-10">
        {/* Brand row */}
        <div className="grid gap-14 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-[1.6rem] uppercase leading-tight tracking-[0.14em] text-ivory">
              Wire<span className="italic">mesh</span>
            </p>
            <p className="mt-5 max-w-xs text-[0.85rem] font-light leading-7 text-mist/80">
              An interior design studio in Dhaka composing houses and offices
              of bespoke luxury — understated confidence, organic textures,
              delivered turnkey.
            </p>
            <p className="meta mt-8 !text-champagne/70">Dhaka · Bangladesh</p>
          </div>

          <nav className="md:col-span-2" aria-label="Footer">
            <p className="meta !text-champagne/80">Navigate</p>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="link-line text-[0.82rem] font-light uppercase tracking-[0.22em] text-ivory/70 hover:text-ivory"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="meta !text-champagne/80">Follow</p>
            <SocialRow className="mt-5" />
            <p className="mt-5 text-[0.72rem] font-light leading-6 text-mist/60">
              New works and site progress, posted first on social.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="meta !text-champagne/80">Visit</p>
            <ul className="mt-5 flex flex-col gap-5">
              <li>
                <p className="meta !text-mist/60">Office</p>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-2 inline-block text-[0.82rem] font-light leading-7 text-ivory/70 hover:text-ivory"
                >
                  {OFFICE_ADDRESS}
                </a>
              </li>
              <li>
                <p className="meta !text-mist/60">Factory</p>
                <p className="mt-2 text-[0.82rem] font-light leading-7 text-ivory/70">
                  {FACTORY_ADDRESS}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="shell relative z-10">
        {/* Watermark */}
        <p
          className="wordmark pointer-events-none select-none mt-10 text-center text-[16vw] leading-[0.85] md:text-[14vw]"
          aria-hidden="true"
        >
          WIREMESH
        </p>

        {/* Colophon */}
        <div className="hairline hairline--dark mt-2 flex flex-col items-center justify-between gap-4 py-8 text-center md:flex-row md:text-left">
          <p className="text-[0.64rem] font-light uppercase tracking-[0.3em] text-mist/60">
            © MMXXVI Wiremesh Design Studio
          </p>
          <a href="tel:+8801736091458" className="text-[0.64rem] font-light uppercase tracking-[0.3em] text-mist/60 transition-colors duration-500 hover:text-champagne">
            +880 1736-091458
          </a>
        </div>
      </div>
    </footer>
  );
}
