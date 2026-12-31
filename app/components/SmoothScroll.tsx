"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;

    function configure() {
      scroll?.destroy();
      scroll = motion.matches ? new Lenis({
        autoRaf: true,
        duration: 1,
        easing: t => t === 1 ? 1 : 1 - 2 ** (-10 * t),
        smoothWheel: true,
        syncTouch: false,
      }) : undefined;
    }

    // A pending wheel glide shouldn't pull the page back after native navigation.
    function interrupt() {
      if (scroll?.isScrolling === "smooth") scroll.reset();
    }

    configure();
    motion.addEventListener("change", configure);
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("keydown", interrupt);
    window.addEventListener("popstate", interrupt);
    return () => {
      scroll?.destroy();
      motion.removeEventListener("change", configure);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("popstate", interrupt);
    };
  }, []);

  return null;
}
