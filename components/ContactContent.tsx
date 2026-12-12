"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SocialRow from "./SocialIcons";
import Monogram from "./Monogram";
import { MAPS_LINK, OFFICE_ADDRESS, FACTORY_ADDRESS } from "@/lib/maps";

/**
 * Consultation form + studio particulars (office, factory, call,
 * follow) on a graded dark plate.
 */
export default function ContactContent() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* plate */}
      <div className="absolute inset-0">
        <img
          src="/images/vanity-corner.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/60 to-ink/90" />
      </div>

      <div className="shell relative z-10 grid gap-16 py-24 md:py-32 lg:grid-cols-2 lg:gap-24">
        {/* Particulars */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow eyebrow--dark">The Studio</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-md text-[0.95rem] font-light leading-8 text-ivory/75">
              Tell us a little about the space and the life — or the work —
              you intend for it. The studio reads every note and responds
              personally.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="hairline hairline--dark mt-10 grid gap-8 pt-8 sm:grid-cols-2">
              <div>
                <p className="meta !text-champagne/80">Office</p>
                <p className="mt-3 text-[0.88rem] font-light leading-7 text-ivory/80">
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line"
                  >
                    {OFFICE_ADDRESS}
                  </a>
                </p>
              </div>
              <div>
                <p className="meta !text-champagne/80">Factory</p>
                <p className="mt-3 text-[0.88rem] font-light leading-7 text-ivory/80">
                  {FACTORY_ADDRESS}
                  <br />
                  <span className="text-[0.72rem] text-ivory/60">
                    Furniture, joinery &amp; fit-out production
                  </span>
                </p>
              </div>
              <div>
                <p className="meta !text-champagne/80">Call</p>
                <p className="mt-3 text-[0.88rem] font-light leading-7 text-ivory/80">
                  <a href="tel:+8801736091458" className="link-line">
                    +880 1736-091458
                  </a>
                </p>
              </div>
              <div>
                <p className="meta !text-champagne/80">Follow</p>
                <SocialRow className="mt-4" size="sm" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="meta !text-champagne/60">
              Visits by appointment — at your site, or at the Madani Avenue office
            </p>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.14} className="self-center">
          <div className="border border-ivory/12 bg-ink/60 p-8 backdrop-blur-md md:p-12">
            {sent ? (
              <div role="status" aria-live="polite" className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <Monogram size="lg" tone="champagne" className="border-champagne/45" />
                <p className="mt-8 font-serif text-[1.9rem] font-light text-ivory">
                  Thank you — <span className="serif-italic text-champagne">noted with care.</span>
                </p>
                <p className="mt-4 max-w-sm text-[0.88rem] font-light leading-7 text-mist">
                  Your note has reached the studio. We respond personally,
                  within two working days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-7"
              >
                <p className="font-serif text-[1.7rem] font-light text-ivory">
                  Request a <span className="serif-italic text-champagne">consultation</span>
                </p>
                <div className="grid gap-7 sm:grid-cols-2">
                  <input
                    required
                    className="field"
                    placeholder="Full name"
                    name="name"
                    autoComplete="name"
                    aria-label="Full name"
                  />
                  <input
                    required
                    type="email"
                    className="field"
                    placeholder="Email address"
                    name="email"
                    autoComplete="email"
                    aria-label="Email address"
                  />
                </div>
                <div className="relative">
                  <select
                    name="interest"
                    className="field appearance-none pr-8"
                    defaultValue=""
                    aria-label="Nature of the project"
                  >
                    <option value="" disabled>
                      Nature of the project
                    </option>
                    <option>Residential interior design</option>
                    <option>Corporate office interior</option>
                    <option>Showroom interior</option>
                    <option>Hotel &amp; resort interior</option>
                    <option>Restaurant &amp; café interior</option>
                    <option>Kitchen &amp; dining</option>
                    <option>Furniture &amp; joinery</option>
                    <option>Lighting solutions</option>
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[0.6rem] text-champagne/70"
                  >
                    &#9662;
                  </span>
                </div>
                <textarea
                  rows={3}
                  name="message"
                  className="field resize-none"
                  placeholder="The space, the neighbourhood, the feeling you seek…"
                  aria-label="Tell us about the space and the feeling you seek"
                />
                <button type="submit" className="btn btn-solid mt-2 justify-center">
                  Send to the Studio
                </button>
                <p className="text-center text-[0.62rem] font-light uppercase tracking-[0.25em] text-ivory/40">
                  Replies within two working days · Strict confidence
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
