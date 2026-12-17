"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  ChartIcon,
  CodeIcon,
  GearIcon,
  LayersIcon,
  RocketIcon,
  TargetIcon,
  TrendUpIcon,
  UsersIcon,
} from "@/components/flow-icons";

/* ------------------------------------------------------------------
   Layout. The diagram is drawn on a fixed 1200 × 330 canvas; cards are
   positioned HTML and the wires are an SVG on the same coordinates.
   The canvas is scaled to fit, and on narrow screens it pans to follow
   the animation, like a camera.
------------------------------------------------------------------- */
const W = 1200;
const H = 330;
const MID = 108; // vertical centre of the main row
const CARD = { w: 124, h: 136, top: 40, step: 160 };
const OUT = { x: 812, w: 224, h: 62 };
const OWN = { x: 1080, w: 120 };
const PILL = { x: 400, w: 400, top: 264, h: 52 };
const LOOP_Y = PILL.top + PILL.h / 2;

const BEAT_MS = 420;
const RED = "#e6161f";
const NAVY = "#1b2559";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const stages: { title: string; sub: string; icon: Icon; tone: string }[] = [
  { title: "Identify", sub: "the right problem", icon: TargetIcon, tone: RED },
  { title: "Work", sub: "with stakeholders", icon: UsersIcon, tone: NAVY },
  { title: "Design", sub: "the solution", icon: LayersIcon, tone: RED },
  { title: "Build", sub: "across the stack", icon: CodeIcon, tone: NAVY },
  { title: "Deploy", sub: "into real environments", icon: RocketIcon, tone: RED },
];

const outcomes: { title: string; sub: string; icon: Icon; cy: number }[] = [
  { title: "In the business", sub: "With real users & stakeholders", icon: UsersIcon, cy: 38 },
  { title: "In production", sub: "Scalable, reliable & usable", icon: GearIcon, cy: MID },
  { title: "With impact", sub: "Measurable business outcomes", icon: ChartIcon, cy: 178 },
];

/* ------------------------------------------------------------------
   Timeline. Each beat lights the next piece of the flow.
   0,2,4,6,8 = stage cards · 1,3,5,7 = wires between them
   9 branch out · 10 outcome cards · 11 merge in · 12 own the outcome
   13 the loop back · 14 the FDE pill · then a short hold and a reset.
------------------------------------------------------------------- */
const B = { branch: 9, outcomes: 10, merge: 11, own: 12, loop: 13, pill: 14 } as const;
const LAST = B.pill;
const CYCLE = LAST + 6;

const steps = [
  {
    n: "01",
    label: "Discover",
    title: "Understand the problem.",
    desc: "Work directly with stakeholders to identify where AI can create meaningful value.",
    start: 0,
    end: 3,
  },
  {
    n: "02",
    label: "Build",
    title: "Build the solution.",
    desc: "Turn an idea into a working system across models, software, data, and infrastructure.",
    start: 4,
    end: 7,
  },
  {
    n: "03",
    label: "Deploy",
    title: "Deploy it for real.",
    desc: "Navigate the constraints of an actual business environment and make the system usable.",
    start: 8,
    end: 11,
  },
  {
    n: "04",
    label: "Own",
    title: "Own what happens next.",
    desc: "Measure results, iterate, improve reliability, and keep the system working.",
    start: 12,
    end: LAST,
  },
];

const stageX = (i: number) => i * CARD.step;

/** Canvas x the camera centres on for a given beat. */
function focusX(beat: number) {
  if (beat < 0) return stageX(0) + CARD.w / 2;
  if (beat <= 8) {
    const i = Math.floor(beat / 2);
    return beat % 2 === 0 ? stageX(i) + CARD.w / 2 : stageX(i) + CARD.w + 18;
  }
  if (beat === B.branch) return 800;
  if (beat === B.outcomes) return OUT.x + OUT.w / 2;
  if (beat === B.merge) return 1050;
  if (beat === B.own) return OWN.x + OWN.w / 2;
  return W / 2;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------------ */

function Wire({ d, lit, delay = 0 }: { d: string; lit: boolean; delay?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="#d4d4d8" strokeWidth={1.5} strokeDasharray="4 5" />
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={RED}
        strokeWidth={2}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: lit ? 0 : 1,
          transition: `stroke-dashoffset ${lit ? 380 : 250}ms cubic-bezier(0.4, 0, 0.2, 1) ${lit ? delay : 0}ms`,
          filter: "drop-shadow(0 0 3px rgba(230, 22, 31, 0.45))",
        }}
      />
    </>
  );
}

function Node({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={4.5}
      stroke={RED}
      strokeWidth={1.75}
      style={{ fill: lit ? RED : "#fff", transition: "fill 200ms ease" }}
    />
  );
}

const cardBase = "border border-ink/[0.08] bg-white";
const litGlow = "0 1px 2px rgba(5,5,5,0.04), 0 14px 30px -16px rgba(20,32,48,0.3)";

export default function FdeFlow() {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [beat, setBeat] = useState(-1);

  // Track the available width.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Only animate while the diagram is on screen.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Respect reduced-motion: show the finished flow without looping.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => setBeat((b) => (b >= CYCLE ? -1 : b + 1)), BEAT_MS);
    return () => window.clearInterval(id);
  }, [inView, reduced]);

  const b = reduced ? LAST : beat;
  const on = (n: number) => b >= n;
  const activeStep = b < 0 ? -1 : b > LAST ? steps.length - 1 : steps.findIndex((s) => b >= s.start && b <= s.end);
  const shownStep = steps[Math.max(activeStep, 0)];

  // Fit the canvas; pan when it is wider than the frame.
  const scale = width ? clamp(width / W, 0.8, 1) : 1;
  const scaledW = W * scale;
  const panning = width > 0 && scaledW > width + 1;
  const tx = !width
    ? 0
    : panning
      ? clamp(width / 2 - focusX(Math.min(b, LAST)) * scale, width - scaledW, 0)
      : (width - scaledW) / 2;

  return (
    <figure aria-labelledby="fde-flow-caption" className="relative w-full">
      <figcaption id="fde-flow-caption" className="sr-only">
        How a Forward Deployed Engineer works: identify the right problem, work with stakeholders, design the
        solution, build across the stack and deploy into real environments, so the system works in the
        business, in production and with impact. Then own the outcome. FDE: end-to-end, in the real world.
      </figcaption>

      <div
        ref={frame}
        className="relative overflow-hidden"
        style={{
          height: H * scale + 24,
          maskImage: panning
            ? "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)"
            : undefined,
        }}
      >
        <div aria-hidden="true" className="flow-dots pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" />
        <div
          className={`absolute top-3 left-0 origin-top-left transition-opacity duration-300 ${width ? "opacity-100" : "opacity-0"}`}
          style={{
            width: W,
            height: H,
            transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
            transition: "transform 450ms cubic-bezier(0.24, 0.9, 0.35, 1.02), opacity 300ms",
          }}
        >
          {/* Wires */}
          <svg
            aria-hidden="true"
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 overflow-visible"
          >
            {[0, 1, 2, 3].map((i) => {
              const x1 = stageX(i) + CARD.w;
              const x2 = stageX(i + 1);
              return <Wire key={i} d={`M ${x1} ${MID} H ${x2}`} lit={on(i * 2 + 1)} />;
            })}

            {outcomes.map((o, i) => (
              <Wire
                key={`b${i}`}
                d={`M 776 ${MID} C 796 ${MID} 796 ${o.cy} ${OUT.x} ${o.cy}`}
                lit={on(B.branch)}
                delay={i * 50}
              />
            ))}
            {outcomes.map((o, i) => (
              <Wire
                key={`m${i}`}
                d={`M ${OUT.x + OUT.w} ${o.cy} C 1054 ${o.cy} 1054 ${MID} 1072 ${MID}`}
                lit={on(B.merge)}
                delay={i * 50}
              />
            ))}

            {/* Loop back along the bottom into the FDE pill */}
            <Wire
              d={`M ${CARD.w / 2} ${CARD.top + CARD.h} V ${LOOP_Y - 6} Q ${CARD.w / 2} ${LOOP_Y} ${CARD.w / 2 + 6} ${LOOP_Y} H ${PILL.x - 8}`}
              lit={on(B.loop)}
            />
            <Wire
              d={`M ${OWN.x + OWN.w / 2} ${CARD.top + CARD.h} V ${LOOP_Y - 6} Q ${OWN.x + OWN.w / 2} ${LOOP_Y} ${OWN.x + OWN.w / 2 - 6} ${LOOP_Y} H ${PILL.x + PILL.w + 8}`}
              lit={on(B.loop)}
            />
            <g
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: on(B.loop) ? RED : "#a1a1aa", transition: "stroke 200ms ease 300ms" }}
            >
              <path d={`M ${PILL.x - 16} ${LOOP_Y - 7} L ${PILL.x - 8} ${LOOP_Y} L ${PILL.x - 16} ${LOOP_Y + 7}`} />
              <path
                d={`M ${PILL.x + PILL.w + 16} ${LOOP_Y - 7} L ${PILL.x + PILL.w + 8} ${LOOP_Y} L ${PILL.x + PILL.w + 16} ${LOOP_Y + 7}`}
              />
            </g>

            {[0, 1, 2, 3].map((i) => (
              <Node key={i} x={stageX(i) + CARD.w + 18} y={MID} lit={on(i * 2 + 1)} />
            ))}
            <Node x={770} y={MID} lit={on(B.branch)} />
            <Node x={1076} y={MID} lit={on(B.merge)} />
          </svg>

          {/* Stage cards */}
          {stages.map((s, i) => {
            const lit = on(i * 2);
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`absolute flex flex-col items-center justify-center rounded-[4px] px-2 text-center transition-[box-shadow,scale] duration-300 ease-out ${cardBase} ${
                  lit ? "scale-100" : "scale-[0.97]"
                }`}
                style={{
                  left: stageX(i),
                  top: CARD.top,
                  width: CARD.w,
                  height: CARD.h,
                  boxShadow: lit ? litGlow : "none",
                }}
              >
                <Icon
                  className="size-9 transition-colors duration-300"
                  style={{ color: lit ? s.tone : "rgba(5,5,5,0.22)" }}
                />
                <p className="mt-3 text-[17px] leading-tight font-bold tracking-[-0.02em] text-ink">{s.title}</p>
                <p className="mt-1 text-[13.5px] leading-[1.25] text-ink/70">{s.sub}</p>
              </div>
            );
          })}

          {/* Outcome cards */}
          {outcomes.map((o, i) => {
            const lit = on(B.outcomes);
            const Icon = o.icon;
            return (
              <div
                key={o.title}
                className={`absolute flex items-center gap-3 rounded-[4px] pr-3 pl-4 transition-[box-shadow,scale] duration-300 ease-out ${cardBase} ${
                  lit ? "scale-100" : "scale-[0.97]"
                }`}
                style={{
                  left: OUT.x,
                  top: o.cy - OUT.h / 2,
                  width: OUT.w,
                  height: OUT.h,
                  boxShadow: lit ? litGlow : "none",
                  transitionDelay: lit ? `${i * 60}ms` : "0ms",
                }}
              >
                <Icon
                  className="size-7 shrink-0 transition-colors duration-300"
                  style={{ color: lit ? NAVY : "rgba(5,5,5,0.22)" }}
                />
                <div className="min-w-0">
                  <p className="text-[15px] leading-tight font-bold tracking-[-0.02em] text-ink">{o.title}</p>
                  <p className="mt-0.5 text-[12px] leading-[1.2] text-ink/70">{o.sub}</p>
                </div>
              </div>
            );
          })}

          {/* Own the outcome */}
          <div
            className={`absolute flex flex-col items-center justify-center rounded-[4px] px-3 text-center transition-[box-shadow,color,scale] duration-300 ease-out ${cardBase} ${
              on(B.own) ? "scale-100 text-accent" : "scale-[0.97] text-ink"
            }`}
            style={{
              left: OWN.x,
              top: CARD.top,
              width: OWN.w,
              height: CARD.h,
              boxShadow: on(B.own) ? litGlow : "none",
            }}
          >
            <TrendUpIcon
              className="size-9 transition-colors duration-300"
              style={{ color: on(B.own) ? RED : "rgba(5,5,5,0.22)" }}
            />
            <p className="mt-3 text-[18px] leading-[1.15] font-bold tracking-[-0.02em] transition-colors duration-300">
              Own the
              <br />
              outcome
            </p>
          </div>

          {/* FDE pill */}
          <div
            className={`absolute flex items-center justify-center gap-4 rounded-[4px] transition-[box-shadow] duration-300 ${cardBase}`}
            style={{
              left: PILL.x,
              top: PILL.top,
              width: PILL.w,
              height: PILL.h,
              boxShadow: on(B.pill) ? litGlow : "none",
            }}
          >
            <LayersIcon className="size-7 text-accent" />
            <p className="flex items-center gap-4">
              <span className="text-[28px] leading-none font-extrabold tracking-[-0.03em] text-accent">FDE</span>
              <span aria-hidden="true" className="h-7 w-px bg-ink/20" />
              <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                End-to-End, In the Real World
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Steps, with progress bars that follow the animation */}
      <ol className="mt-8 grid grid-cols-4 gap-3 border-t border-line sm:gap-6 lg:gap-10">
        {steps.map((s, i) => {
          const fill = b < 0 ? 0 : clamp((b - s.start + 1) / (s.end - s.start + 1), 0, 1);
          const active = i === activeStep;
          return (
            <li key={s.n}>
              <button
                type="button"
                onClick={() => setBeat(s.start)}
                aria-current={active ? "step" : undefined}
                className="group relative block w-full pt-4 text-left"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-0.5 bg-accent transition-[width] duration-[420ms] ease-linear"
                  style={{ width: `${fill * 100}%` }}
                />
                <span
                  className={`block text-xs font-semibold tracking-wide tabular-nums transition-colors sm:text-sm ${
                    active ? "text-accent" : "text-ink/45 group-hover:text-ink/70"
                  }`}
                >
                  {s.n}
                  <span className="hidden sm:inline"> — </span>
                  <span className="block sm:inline">{s.label}</span>
                </span>
                <span className="mt-3 hidden text-[15px] leading-6 text-[#52525b] md:block">
                  <strong className="font-semibold text-ink">{s.title}</strong> {s.desc}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 min-h-[72px] text-[15px] leading-6 text-[#52525b] md:hidden">
        <strong className="font-semibold text-ink">{shownStep.title}</strong> {shownStep.desc}
      </p>
    </figure>
  );
}
