"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

/**
 * Fixed navigation: transparent & ivory over each page's dark hero band,
 * glass-ivory with ink type once the page scrolls.
 * Mobile reveals a full-screen ink overlay menu.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu and reset chrome on route change
  useEffect(() => {
    setOpen(false);
    setScrolled(false);
    document.documentElement.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    if (open) document.documentElement.style.overflow = "hidden";
    else document.documentElement.style.overflow = "";
  }, [open]);

  // "/" is active only on the home route itself
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const tone = scrolled ? "text-ink" : "text-ivory";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-700 ${
          scrolled
            ? "bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_rgba(23,18,14,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="shell flex items-center justify-between py-[1.15rem] md:py-[1.4rem]">
          {/* Wordmark */}
          <Link
            href="/"
            className={`font-serif text-[1.35rem] leading-none uppercase tracking-[0.14em] transition-colors duration-500 ${tone}`}
          >
            Wire<span className="italic">mesh</span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`link-line text-[0.68rem] font-light uppercase tracking-[0.3em] transition-colors duration-500 ${tone} ${
                  isActive(l.href) ? "is-active" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className={`btn !py-[0.8em] !px-[1.7em] text-[0.64rem] ${
                scrolled
                  ? "btn-ink"
                  : "btn-ghost bg-ink/30 backdrop-blur-sm"
              }`}
            >
              Consultation
            </Link>
          </div>

          {/* Mobile trigger */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[130] flex h-10 w-10 items-center justify-center lg:hidden"
          >
            <span className="relative block h-[9px] w-[26px]">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-500 ${
                  open ? "translate-y-[4px] rotate-45" : ""
                } ${tone}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-500 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                } ${tone}`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-ink transition-[transform] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          open ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="shell flex h-full flex-col justify-between py-28">
          <nav className="flex flex-col gap-2">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="mask-line font-serif text-[2.4rem] font-light text-ivory sm:text-[2.9rem]"
              >
                <span
                  style={{
                    animation: open
                      ? `line-rise 0.9s cubic-bezier(0.22,1,0.36,1) ${0.25 + i * 0.08}s forwards`
                      : "none",
                    transform: open ? undefined : "translateY(115%)",
                  }}
                >
                  {l.label}
                </span>
              </Link>
            ))}
          </nav>
          <div
            className="fade-in-slow"
            style={{ animationDelay: "0.8s", opacity: open ? undefined : 0 }}
          >
            <p className="eyebrow eyebrow--dark">Studio</p>
            <p className="mt-3 text-[0.8rem] font-light leading-7 text-mist">
              Dhaka, Bangladesh
              <br />
              +880 1736-091458
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
