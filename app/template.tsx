"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Remounts on every route navigation: fades the new page in
 * and resets scroll (Lenis-aware) to the top.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const w = window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } };
    if (w.__lenis) w.__lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return <div className="page-enter">{children}</div>;
}
