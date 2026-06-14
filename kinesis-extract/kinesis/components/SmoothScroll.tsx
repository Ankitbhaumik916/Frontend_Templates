"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

// Wrap your app once. Smooth scroll is the cheapest way to make a site
// feel "designed." Everything scroll-linked below reads from this.
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect users who don't want motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
    });

    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
