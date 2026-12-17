"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Auto-slide speed, in px per second. */
const SPEED = 40;
/** How long the slide waits after the user lets go, in ms. */
const RESUME_AFTER = 1600;

/**
 * Horizontal scroller for the projects wall. Its children are two identical
 * tracks; the scroller drifts left on its own and wraps by one track's width,
 * so the loop never ends. Users can also take over: drag with the mouse,
 * swipe on touch, scroll sideways on a trackpad or use the arrow keys. The
 * drift keeps going under the pointer; it only waits while the user is
 * scrolling it, and never runs with reduced motion.
 */
export default function ProjectsWall({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const row = el?.firstElementChild as HTMLElement | null;
    const track = row?.firstElementChild as HTMLElement | null;
    if (!el || !row || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const period = () => track.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0");

    let pos = 0;
    let last = performance.now();
    let raf = 0;
    let visible = false;
    let resumeAt = 0;
    let drag: { x: number; left: number; moved: boolean } | null = null;

    /** Keep scrollLeft inside one period; returns how far it jumped. */
    const wrap = () => {
      const p = period();
      if (p <= 0) return 0;
      let jump = 0;
      if (el.scrollLeft >= p + 1) jump = -p;
      else if (el.scrollLeft < 1) jump = p;
      if (jump) {
        el.scrollLeft += jump;
        pos += jump;
      }
      return jump;
    };

    // Start one period in, so the row can be dragged to the right straight away.
    el.scrollLeft = period();
    pos = el.scrollLeft;

    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (!reduce && visible && !drag && t > resumeAt) {
        // Pick up any scroll the user made since the last frame.
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += (SPEED * dt) / 1000;
        el.scrollLeft = pos;
        wrap();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const pause = () => {
      resumeAt = performance.now() + RESUME_AFTER;
    };

    const onScroll = () => {
      // A scroll we did not make (swipe momentum, trackpad): hold the drift.
      if (Math.abs(el.scrollLeft - pos) > 2 && !drag) pause();
      const jump = wrap();
      if (drag && jump) drag.left += jump;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 3) drag.moved = true;
      el.scrollLeft = drag.left - dx;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!drag) return;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      drag = null;
      delete el.dataset.dragging;
      pause();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      pause();
      el.scrollBy({ left: e.key === "ArrowRight" ? 320 : -320, behavior: "smooth" });
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = performance.now();
    });
    io.observe(el);

    const opts = { passive: true } as const;
    el.addEventListener("scroll", onScroll, opts);
    el.addEventListener("wheel", pause, opts);
    el.addEventListener("touchstart", pause, opts);
    el.addEventListener("touchmove", pause, opts);
    el.addEventListener("touchend", pause, opts);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", pause);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchmove", pause);
      el.removeEventListener("touchend", pause);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="proj-wall"
      tabIndex={0}
      role="region"
      aria-label="Projects. Drag, swipe or use the arrow keys to browse."
    >
      <div className="proj-row">{children}</div>
    </div>
  );
}
