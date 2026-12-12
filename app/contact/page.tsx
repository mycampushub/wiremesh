import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactContent from "@/components/ContactContent";
import Reveal from "@/components/Reveal";
import { SOCIALS } from "@/components/SocialIcons";
import {
  MAPS_EMBED,
  MAPS_LINK,
  MAPS_DIRECTIONS,
  OFFICE_ADDRESS,
  OFFICE_ADDRESS_SHORT,
  FACTORY_ADDRESS,
} from "@/lib/maps";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation with Wiremesh Design Studio — interior design for houses, offices and restaurants in Dhaka and beyond.",
};

export default function ContactPage() {
  const localLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Wiremesh Design Studio",
    description:
      "Interior design studio in Dhaka, Bangladesh — residential, corporate office, showroom, hotel & resort and restaurant interiors, designed and built turnkey.",
    telephone: "+880 1736-091458",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Uday Green Garden, DIU Campus Road, Madani Avenue",
      addressLocality: "Dhaka",
      postalCode: "1212",
      addressCountry: "BD",
    },
    sameAs: SOCIALS.map((s) => s.href),
    hasMap: MAPS_LINK,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localLd) }}
      />

      <PageHero
        eyebrow="Consultation"
        title={
          <>
            Begin the <span className="serif-italic text-champagne">conversation</span>
          </>
        }
        intro="Every project starts the same way — a site visit and an honest conversation about how you live or work. No obligation."
        img="/images/dressing-room.jpg"
        meta="Replies within two working days"
      />

      <ContactContent />

      {/* ── The studio on the map ─────────────────────────── */}
      <section className="hairline bg-ivory py-24 md:py-28">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Find Us</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-3 mt-6 text-ink">
                The studio on <span className="serif-italic text-gold">the map</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-[0.88rem] font-light leading-7 text-taupe">
                Office — {OFFICE_ADDRESS}. Factory — {FACTORY_ADDRESS}. The
                studio works across Dhaka and beyond; visits by appointment,
                at your site or at the Madani Avenue office.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={MAPS_DIRECTIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink"
                >
                  Get Directions
                </a>
                <a
                  href="tel:+8801736091458"
                  className="link-line text-[0.66rem] uppercase tracking-[0.3em] text-ink"
                >
                  Call the Studio
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-8">
            <div className="border border-ink/10 bg-parchment p-2 shadow-[0_30px_60px_-35px_rgba(23,18,14,0.35)]">
              <div className="relative aspect-[16/9] overflow-hidden md:aspect-[16/8]">
                <iframe
                  src={MAPS_EMBED}
                  title="Wiremesh Design Studio — Uday Green Garden, Madani Avenue, Dhaka"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0 grayscale contrast-[0.95]"
                />
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 left-4 flex items-center gap-3 border border-ink/10 bg-ivory/90 px-5 py-3 backdrop-blur-sm transition-colors duration-500 hover:border-gold/60"
                >
                  <span className="font-serif text-[0.95rem] font-light text-ink">
                    Wiremesh Design Studio
                  </span>
                  <span className="meta !text-gold">{OFFICE_ADDRESS_SHORT}</span>
                </a>
              </div>
            </div>
            <p className="meta mt-4 !text-taupe">
              Pinned to the studio&rsquo;s office at Uday Green Garden — opens
              the full map with directions.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
