import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import Monogram from "@/components/Monogram";
import { SERVICES, getService, otherServices } from "@/lib/services";

type Props = PageProps<"/services/[slug]">;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Not Found" };
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

function ServiceSkeleton() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ink">
      <p className="eyebrow eyebrow--dark">Wiremesh</p>
    </div>
  );
}

async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = otherServices(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Wiremesh Design Studio",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      telephone: "+880 1736-091458",
    },
    areaServed: "Dhaka, Bangladesh",
    serviceType: "Interior Design",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Our Services"
        title={
          <>
            {service.heroPre}{" "}
            <span className="serif-italic text-champagne">{service.heroAccent}</span>
          </>
        }
        intro={service.intro}
        img={service.heroImg}
        meta={service.heroMeta}
      />

      {/* ── Overview ───────────────────────────────── */}
      <section className="hairline bg-ivory py-24 md:py-32">
        <div className="shell grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow">End-to-End</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-3 mt-6 text-ink">
                One studio,{" "}
                <span className="serif-italic text-gold">every scope</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="meta mt-8 !text-taupe">{service.summary}</p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            {service.overview.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.08}>
                <p className="mb-6 text-[0.95rem] font-light leading-8 text-ink/80">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Aspects ────────────────────────────────── */}
      <section className="bg-parchment py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="eyebrow">Every Aspect</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display-2 mt-6 text-ink">
                  Every aspect,{" "}
                  <span className="serif-italic text-gold">described</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="meta max-w-xs !text-taupe">
                The full scope of a {service.short.toLowerCase()} commission — room by room, system by system.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-14 gap-y-16 md:grid-cols-2">
            {service.aspects.map((a, i) => (
              <Reveal key={a.title} delay={(i % 2) * 0.08}>
                <article className="group">
                  {a.img && (
                    <div className="img-zoom mb-7 aspect-[4/3] overflow-hidden">
                      <img
                        src={a.img}
                        alt={`${service.name} in Dhaka — ${a.title} by Wiremesh Design Studio`}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-[0.85rem] italic text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-[1.45rem] font-light leading-tight text-ink">
                      {a.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-[0.88rem] font-light leading-7 text-taupe">
                    {a.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Turnkey includes ───────────────────────── */}
      <section className="bg-espresso py-24 md:py-32">
        <div className="shell">
          <div className="text-center">
            <Reveal>
              <p className="eyebrow eyebrow--dark">Turnkey Scope</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-2 mx-auto mt-6 max-w-2xl text-ivory">
                Included in <span className="serif-italic text-champagne">every</span> commission
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((inc, i) => (
              <Reveal key={inc.label} delay={(i % 3) * 0.07}>
                <div className="h-full bg-espresso p-8 transition-colors duration-500 hover:bg-coffee/70">
                  <div className="flex items-center gap-3">
                    <Monogram size="xs" tone="champagne" className="mt-0.5" />
                    <h3 className="font-serif text-[1.2rem] font-light text-ivory">
                      {inc.label}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.82rem] font-light leading-6 text-mist/80">
                    {inc.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ────────────────────────────────── */}
      <Process />

      {/* ── FAQ ────────────────────────────────────── */}
      <section className="hairline bg-ivory py-24 md:py-32">
        <div className="shell grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow">Questions</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display-3 mt-6 text-ink">
                Common <span className="serif-italic text-gold">questions</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8">
                <Link href="/contact" className="link-line text-[0.66rem] uppercase tracking-[0.3em] text-ink">
                  Ask us directly
                </Link>
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            {service.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.06}>
                <div className="border-t border-ink/10 py-8">
                  <h3 className="flex items-baseline gap-4 font-serif text-[1.25rem] font-light text-ink">
                    <span className="text-[0.7rem] italic text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </h3>
                  <p className="mt-4 pl-10 text-[0.88rem] font-light leading-7 text-taupe">
                    {f.a}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-ink/10" />
          </div>
        </div>
      </section>

      {/* ── Related services ──────────────────────── */}
      <section className="bg-parchment py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <h2 className="display-3 text-ink">
                Other <span className="serif-italic text-gold">services</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link href="/services" className="link-line text-[0.66rem] uppercase tracking-[0.3em] text-ink">
                All services
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <div className="img-zoom aspect-[4/3] overflow-hidden">
                    <img
                      src={s.heroImg}
                      alt={`${s.name} — Wiremesh Design Studio, Dhaka`}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[1.35rem] font-light text-ink transition-colors duration-500">
                    {s.name}
                    <span className="ml-2 font-sans text-[0.62rem] uppercase tracking-[0.3em] text-gold opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Explore →
                    </span>
                  </h3>
                  <p className="mt-2 text-[0.82rem] font-light leading-6 text-taupe">
                    {s.summary}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="hairline bg-ivory py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <p className="font-serif text-[1.8rem] font-light text-ink">
            Your {service.short.toLowerCase()} project begins with a{" "}
            <span className="serif-italic text-gold">conversation.</span>
          </p>
          <Link
            href="/contact"
            className="btn btn-ink"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}
