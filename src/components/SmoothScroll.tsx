"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Eased mouse-wheel scrolling for the whole page (Lenis). Scroll position
 * stays native, so sticky elements, IntersectionObservers and the navbar's
 * scroll listener keep working. Touch scrolling is left to the device, and
 * nothing is smoothed when the visitor asks for reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      autoRaf: true,
      // In-page links (#curriculum, #faq…) glide too; Lenis honours the
      // html scroll-padding-top that keeps targets clear of the navbar.
      anchors: true,
      allowNestedScroll: true,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
