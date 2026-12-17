"use client";

import { useEffect, useRef, useState } from "react";
import type { Phase } from "@/lib/curriculum";

/**
 * Phase tabs + a sideways track of phase cards, like the "How a project
 * runs" carousel on pentaclay.com. Tabs and the prev/next buttons jump to a
 * card; scrolling, swiping or dragging the track with the mouse moves the
 * active tab along. Every phase's modules and topics are in the markup, in
 * <details>, so they are readable without JavaScript and by search engines.
 */

const tints = ["#fdece7", "#eaf0fb", "#fdf5e8", "#ecf5ed"];
const pad = (n: number) => String(n).padStart(2, "0");

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dir === "left" ? (
        <path d="M15 10H5m4.5-4.5L5 10l4.5 4.5" />
      ) : (
        <path d="M5 10h10m-4.5-4.5L15 10l-4.5 4.5" />
      )}
    </svg>
  );
}

export default function CurriculumTrack({ phases }: { phases: Phase[] }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const cards = () =>
    Array.from(
      trackRef.current?.querySelectorAll<HTMLElement>("[data-card]") ?? [],
    );

  /** The track's left padding: where a snapped card starts. */
  const inset = () =>
    parseFloat(
      trackRef.current ? getComputedStyle(trackRef.current).paddingLeft : "0",
    ) || 0;

  /** Index of the card whose left edge is nearest the track's left edge. */
  const nearest = () => {
    const track = trackRef.current;
    if (!track) return 0;
    let best = 0;
    let dist = Infinity;
    cards().forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - inset() - track.scrollLeft);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  };

  const go = (i: number) => {
    const track = trackRef.current;
    const card = cards()[Math.max(0, Math.min(phases.length - 1, i))];
    if (!track || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    track.scrollTo({
      left: card.offsetLeft - inset(),
      behavior: smooth ? "smooth" : "auto",
    });
  };

  // Keep the active tab in view inside the (scrollable) tab bar.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.querySelectorAll<HTMLElement>("button")[active];
    if (!bar || !tab) return;
    bar.scrollTo({
      left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  // Mouse drag on the track, plus following the scroll position.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    let drag: { x: number; left: number; moved: boolean } | null = null;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setActive(nearest()));
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 4) return;
      if (!drag.moved) {
        drag.moved = true;
        track.setPointerCapture(e.pointerId);
        track.dataset.dragging = "";
      }
      track.scrollLeft = drag.left - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      if (track.hasPointerCapture(e.pointerId))
        track.releasePointerCapture(e.pointerId);
      if (!moved) return;
      delete track.dataset.dragging;
      go(nearest());
      // Swallow the click that ends a drag, so it does not toggle a module.
      const block = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      track.addEventListener("click", block, { capture: true, once: true });
      setTimeout(
        () => track.removeEventListener("click", block, { capture: true }),
        0,
      );
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
    };
    // go/nearest only read refs; binding once is intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="px-(--side)">
        <div className="mx-auto mb-4 flex max-w-[1200px] items-center gap-3 min-[760px]:gap-4">
          <div
            ref={tabsRef}
            className="cur-tabs flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-[6px] bg-[#141414] p-1 shadow-[inset_0_0_0_1px_#242424]"
            aria-label="Curriculum phases"
          >
            {phases.map((phase, i) => (
              <button
                key={phase.title}
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "step" : undefined}
                className={`grid shrink-0 gap-0.5 rounded-[4px] px-3.5 py-2 text-left transition-colors duration-200 min-[760px]:w-[172px] ${
                  i === active
                    ? "bg-accent text-white/80"
                    : "text-[#9b9b9b] hover:bg-[#1e1e1e]"
                }`}
              >
                <b
                  className={`text-[13px] leading-5 font-semibold min-[760px]:text-[14px] ${i === active ? "text-white" : "text-white/90"}`}
                >
                  Phase {pad(i + 1)}
                </b>
                <span className="hidden truncate text-[12.5px] leading-[18px] min-[760px]:block">
                  {phase.title}
                </span>
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous phase"
              className="grid size-10 place-items-center rounded-full text-white shadow-[inset_0_0_0_1px_#2a2a2a] transition-colors hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === phases.length - 1}
              aria-label="Next phase"
              className="grid size-10 place-items-center rounded-full text-white shadow-[inset_0_0_0_1px_#2a2a2a] transition-colors hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="cur-track">
        {phases.map((phase, i) => {
          const topics = phase.modules.reduce((n, m) => n + m.topics.length, 0);
          return (
            <article
              key={phase.title}
              data-card
              aria-labelledby={`phase-${i + 1}`}
              className="cur-card"
            >
              <div className="flex min-w-0 flex-col">
                <span className="text-[36px] leading-none font-semibold tracking-[-0.04em] text-[#e4e4e4] min-[760px]:text-[52px]">
                  {pad(i + 1)}
                </span>
                <p className="mt-4 text-[13px] font-semibold tracking-[0.08em] text-accent uppercase">
                  Phase {pad(i + 1)}
                </p>
                <h3
                  id={`phase-${i + 1}`}
                  className="mt-1.5 text-[24px] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-ink min-[760px]:text-[28px]"
                >
                  {phase.title}
                </h3>
                <dl className="mt-auto grid grid-cols-2 border-t border-line pt-4 max-[899px]:mt-6">
                  <div>
                    <dt className="text-[13px] text-ink/55">Modules</dt>
                    <dd className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-ink">
                      {pad(phase.modules.length)}
                    </dd>
                  </div>
                  <div className="border-l border-line pl-4">
                    <dt className="text-[13px] text-ink/55">Topics</dt>
                    <dd className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-ink">
                      {topics}
                    </dd>
                  </div>
                </dl>
              </div>

              <div
                className="cur-panel relative isolate overflow-hidden rounded-[4px]"
                style={{ background: tints[i % tints.length] }}
              >
                <div
                  aria-hidden="true"
                  className="flow-dots absolute inset-0 -z-10 opacity-70"
                />
                <ul className="cur-modules flex flex-col gap-1.5 p-2 min-[480px]:p-3 min-[760px]:p-4">
                  {phase.modules.map((mod, j) => (
                    <li key={mod.title}>
                      <details
                        className="group rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(5,5,5,0.06),0_6px_16px_-12px_rgba(20,32,48,0.35)]"
                        open={j === 0}
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-2.5 px-3 py-2.5 min-[480px]:gap-3 min-[480px]:px-3.5 [&::-webkit-details-marker]:hidden">
                          <span className="w-7 shrink-0 text-[12.5px] font-semibold min-[480px]:w-8 text-accent tabular-nums">
                            {i + 1}.{j + 1}
                          </span>
                          <span className="min-w-0 flex-1 text-[14px] leading-snug font-medium text-ink min-[760px]:text-[15px]">
                            {mod.title}
                          </span>
                          <span className="hidden shrink-0 text-[12px] text-ink/50 min-[480px]:inline">
                            {mod.topics.length} topics
                          </span>
                          <svg
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-ink/50 transition-transform duration-200 group-open:rotate-180"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m4 6 4 4 4-4" />
                          </svg>
                        </summary>
                        <ul className="flex flex-wrap gap-1.5 px-3 pt-0.5 pb-3 min-[480px]:pr-3.5 min-[480px]:pl-[58px]">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="rounded-full bg-ink/[0.05] px-2.5 py-1 text-[12px] leading-tight text-ink/75"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
