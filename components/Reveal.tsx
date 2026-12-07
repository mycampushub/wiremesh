"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** seconds to delay the transition */
  delay?: number;
  as?: "div" | "section" | "figure" | "li" | "span" | "p";
  style?: CSSProperties;
};

/**
 * Fades / lifts content into view once it enters the viewport.
 *
 * Robustness: server HTML renders content VISIBLE (no is-in gating in
 * CSS), so pages are readable even before React hydrates — or if it
 * never does. After mount (pre-paint) not-yet-visible elements are
 * hidden and the IntersectionObserver takes over. Elements already in
 * view fade in immediately after hydration.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  // Runs during hydration, before the first client paint — swapping to
  // the hidden state here cannot flash, because the visible SSR paint
  // is followed by IO's immediate reveal for in-view elements.
  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as "div";
  // Before mount (SSR / pre-hydration) → visible. After mount → animated.
  const visible = !mounted || inView;

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </Tag>
  );
}
