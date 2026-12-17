"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PerksCanvas from "@/components/PerksCanvas";
import type { SceneKey } from "@/lib/perk-scenes";

export type Perk = {
  name: string;
  line: string;
  /** Particle scene shown in the display while this row is active. */
  scene: SceneKey;
};

/**
 * The list + sticky display of the "What ₹99 unlocks" section, after the
 * "Here's what we do, and where prices start" section on xql.group.
 *
 * The row that crosses a line a little below the middle of the screen (or the
 * row under the mouse) is the active one: its text darkens and the dark panel
 * morphs its particles into that row's scene, captioned "02 / 07 · Name". The panel is decorative
 * (every fact is in the list), so it is hidden from assistive tech.
 */
export default function PerksStage({ perks }: { perks: Perk[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const scenes = useMemo(() => perks.map((p) => p.scene), [perks]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-58% 0px -42% 0px" },
    );
    list.querySelectorAll(":scope > li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="grid min-[900px]:grid-cols-2 min-[900px]:gap-x-12 min-[1100px]:gap-x-16">
      {/* Display: sticky beside the list on desktop, pinned under the nav on phones. */}
      <div aria-hidden="true" className="pk-aside min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:self-start">
        <div className="pk-panel relative overflow-hidden rounded-[4px] bg-[#0b0b0b]">
          <PerksCanvas scenes={scenes} active={active} />
          <div className="pointer-events-none absolute inset-3 rounded-[2px] border border-white/[0.07]" />
          <span className="absolute bottom-[19px] left-[19px] size-1.5 bg-accent" />
          <p className="absolute right-10 bottom-3.5 left-10 flex items-baseline gap-3 text-[13px] leading-tight font-medium">
            <span className="text-white/50 tabular-nums">
              {pad(active + 1)} / {pad(perks.length)}
            </span>
            <span className="text-white">{perks[active].name}</span>
          </p>
        </div>
      </div>

      <div className="min-[900px]:col-start-1 min-[900px]:row-start-1">
        <p className="hidden border-b border-line pb-3.5 text-[14px] font-medium text-ink/50 min-[900px]:block">
          What you get
        </p>
        <ul ref={listRef}>
          {perks.map((p, i) => (
            <li
              key={p.name}
              data-i={i}
              data-on={i === active || undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(i);
              }}
              className="group border-b border-line py-7 min-[900px]:py-8"
            >
              <h3 className="relative text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink/50 transition-colors duration-300 group-data-[on]:text-ink min-[900px]:text-[22px] min-[900px]:before:absolute min-[900px]:before:top-[calc(0.6em-3px)] min-[900px]:before:-left-[15px] min-[900px]:before:size-1.5 min-[900px]:before:bg-accent min-[900px]:before:opacity-0 min-[900px]:before:transition-opacity min-[900px]:before:duration-300 min-[900px]:group-data-[on]:before:opacity-100">
                {p.name}
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-[15px] leading-relaxed text-ink/45 transition-colors duration-300 group-data-[on]:text-body min-[760px]:text-[16px]">
                {p.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
