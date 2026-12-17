"use client";

import { useState, type ReactNode } from "react";

/*
 * The accordion behind "One role. Multiple disciplines." (see Disciplines).
 * One row is open at a time, like the "Four ways to work with us" list on
 * pentaclay.com. Closed panels stay in the page (for search engines) but are
 * collapsed and inert.
 */

export type Discipline = {
  name: string;
  line: string;
  phases: { n: number; title: string }[];
  skills: string[];
  tint: string;
  art: ReactNode;
};

export default function DisciplineAccordion({ items }: { items: Discipline[] }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-t border-line">
      {items.map((d, i) => {
        const isOpen = open === i;
        const num = String(i + 1).padStart(2, "0");
        return (
          <li key={d.name} className="dsc-item border-b border-line" data-open={isOpen || undefined}>
            <h3>
              <button
                type="button"
                id={`dsc-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`dsc-panel-${i}`}
                onClick={() => setOpen((o) => (o === i ? -1 : i))}
                className="group grid w-full cursor-pointer grid-cols-[28px_minmax(0,1fr)_32px] items-center gap-x-4 py-5 text-left min-[760px]:grid-cols-[48px_minmax(0,1fr)_32px] min-[760px]:gap-x-6 min-[760px]:py-6 min-[960px]:grid-cols-[48px_minmax(0,1fr)_minmax(0,320px)_32px]"
              >
                <span className="text-[15px] font-medium text-ink/40 tabular-nums min-[760px]:text-[20px]">
                  {num}
                </span>
                <span className="text-[20px] leading-[1.2] font-semibold tracking-[-0.025em] text-ink min-[760px]:text-[26px] min-[1100px]:text-[28px]">
                  {d.name}
                </span>
                <span
                  className={`hidden font-sans text-[15px] leading-[1.5] text-body text-pretty transition-opacity duration-300 min-[960px]:block ${isOpen ? "opacity-0" : ""}`}
                >
                  {d.line}
                </span>
                <span
                  aria-hidden="true"
                  className={`dsc-ico relative size-8 justify-self-end rounded-[4px] transition-colors duration-300 ${isOpen ? "bg-accent" : "bg-white ring-1 ring-line ring-inset group-hover:bg-[#f6f6f6]"}`}
                />
              </button>
            </h3>

            <div
              id={`dsc-panel-${i}`}
              role="region"
              aria-labelledby={`dsc-btn-${i}`}
              inert={!isOpen}
              className="dsc-panel"
            >
              <div>
                <div className="grid gap-7 pb-8 min-[760px]:pl-[72px] min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,480px)] min-[960px]:gap-10 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
                  <div className="flex min-w-0 flex-col gap-6">
                    <p className="max-w-[26em] text-[17px] leading-[1.5] text-body text-pretty min-[760px]:text-[19px]">
                      {d.line}
                    </p>

                    <div className="grid gap-6 border-t border-line pt-6 min-[520px]:grid-cols-2 min-[520px]:gap-8">
                      <div>
                        <p className="mb-3 text-[12px] font-medium tracking-[0.06em] text-ink/50 uppercase">
                          Where you learn it
                        </p>
                        <ul className="grid gap-2.5">
                          {d.phases.map((p) => (
                            <li key={p.n} className="text-[15px] leading-[1.4] text-ink">
                              <span className="mb-0.5 block text-[12px] font-semibold tracking-[0.04em] text-accent uppercase">
                                Phase {String(p.n).padStart(2, "0")}
                              </span>
                              {p.title}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-3 text-[12px] font-medium tracking-[0.06em] text-ink/50 uppercase">
                          What you&apos;ll use
                        </p>
                        <ul className="grid gap-2">
                          {d.skills.map((s) => (
                            <li
                              key={s}
                              className="relative pl-5 text-[15px] leading-[1.4] text-ink before:absolute before:top-[8px] before:left-1 before:size-[5px] before:rounded-full before:bg-ink"
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href="#curriculum"
                      className="group/link mt-auto inline-flex items-center gap-2 self-start text-[15px] font-medium text-ink underline decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-accent"
                    >
                      See it in the curriculum
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="size-4 transition-transform group-hover/link:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>

                  <div
                    className="dsc-art relative aspect-[3/2] w-full self-start overflow-hidden rounded-[4px]"
                    style={{ backgroundColor: d.tint }}
                  >
                    <div aria-hidden="true" className="flow-dots absolute inset-0" />
                    {d.art}
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
