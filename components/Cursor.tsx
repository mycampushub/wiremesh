"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a difference-blend dot with a trailing ring.
 * Elements carrying [data-cursor] morph the ring into a champagne disc
 * with a label (e.g. "View"). Pointer-fine devices only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-cursor");
    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let rx = -100;
    let ry = -100;
    let dx = -100;
    let dy = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      const zone = (e.target as HTMLElement).closest?.(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (zone) {
        const text = zone.getAttribute("data-cursor") || "";
        setLabel(text);
        ring.classList.add("is-active");
        ring.style.transform = "scale(1)";
      } else {
        const interactive = (e.target as HTMLElement).closest?.(
          "a, button, [role='button'], input, select, textarea, .group"
        );
        ring.classList.remove("is-active");
        setLabel("");
        if (interactive) ring.style.transform = "scale(1.6)";
        else ring.style.transform = "scale(1)";
      }
    };

    const loop = () => {
      rx += (dx - rx) * 0.16;
      ry += (dy - ry) * 0.16;
      dot.style.transform = `translate(${dx}px, ${dy}px)`;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring">
        <span>{label}</span>
      </div>
    </div>
  );
}
