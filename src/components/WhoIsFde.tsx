import type { CSSProperties } from "react";

/*
 * "Who is a Forward Deployed Engineer?" The live course page's section
 * (three steps joined by lines into one role), redrawn in this site's theme:
 * light band, Inter, near-square corners, solid red. The steps light up one
 * after another and a pulse runs down each line (CSS only, see globals.css).
 */

const steps = [
  {
    tag: "Build",
    title: "Turn ideas into working systems.",
    body: "Design and build production-ready applications using software, data, AI models, and modern engineering practices.",
    discipline: "Software Engineering",
  },
  {
    tag: "Deploy",
    title: "Make them work in the real world.",
    body: "Integrate systems into existing environments, handle real-world constraints, and build for reliability, scale, and usability.",
    discipline: "Platform Engineering",
  },
  {
    tag: "Solve",
    title: "Solve the problem, not just the technical task.",
    body: "Work with stakeholders to understand the underlying problem, adapt the solution to the environment, and continuously improve it based on what actually happens in production.",
    discipline: "Solutions Architecture",
  },
];

/* Lines from the middle of each card down to one point (viewBox 1200 x 80). */
const lines = ["M192 0V40H600V80", "M600 0V80", "M1008 0V40H600V80"];

export default function WhoIsFde() {
  return (
    <section
      id="who-is-fde"
      aria-labelledby="who-is-fde-title"
      className="bg-[#f7f7f5] px-(--side) py-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto max-w-[1080px]">
        <header className="mx-auto mb-10 max-w-[860px] text-center min-[760px]:mb-14">
          <p className="flex items-center justify-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Who is an FDE?
          </p>
          <h2
            id="who-is-fde-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Who is a <span className="text-accent">Forward Deployed Engineer?</span>
          </h2>
          <p className="mt-5 text-[17px] leading-[1.5] font-medium text-ink text-pretty min-[760px]:text-[19px]">
            A Forward Deployed Engineer sits where technology meets the real world.
          </p>
          <p className="mx-auto mt-3 max-w-[760px] text-[16px] leading-relaxed text-body text-balance min-[760px]:text-[17px]">
            They combine technical depth with problem-solving, customer context, and ownership — taking an idea all
            the way from a business problem to a working system.
          </p>
        </header>

        <ol className="grid gap-3 min-[900px]:grid-cols-3 min-[900px]:gap-6">
          {steps.map((s, i) => (
            <li
              key={s.tag}
              style={{ "--i": i } as CSSProperties}
              className="who-card relative flex flex-col overflow-hidden rounded-[4px] border border-line bg-white p-6 min-[760px]:p-7"
            >
              <span aria-hidden="true" className="who-bar absolute inset-x-0 top-0 h-[3px] origin-left bg-accent" />
              <p className="who-step flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] uppercase">
                <span aria-hidden="true" className="who-dot relative grid size-6 place-items-center rounded-full border" />
                <span>
                  {String(i + 1).padStart(2, "0")} · {s.tag}
                </span>
              </p>
              <h3 className="mt-6 text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink text-pretty min-[1100px]:text-[22px]">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-body text-pretty">{s.body}</p>
              <span className="mt-auto self-start pt-6">
                <span className="block rounded-[4px] border border-line bg-[#f7f7f5] px-2.5 py-1 text-[13px] font-medium text-ink">
                  {s.discipline}
                </span>
              </span>
            </li>
          ))}
        </ol>

        {/* The three lines meet in one point, then the role. */}
        <div aria-hidden="true" className="relative mx-auto h-10 w-px bg-ink/20 min-[900px]:hidden" />
        <div aria-hidden="true" className="relative hidden h-16 min-[900px]:block">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="who-flow absolute inset-0 size-full">
            {lines.map((d) => (
              <path key={d} d={d} className="base" vectorEffect="non-scaling-stroke" />
            ))}
            {lines.map((d, i) => (
              <path
                key={`p${d}`}
                d={d}
                pathLength={100}
                className="pulse"
                style={{ "--i": i } as CSSProperties}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <span className="absolute top-1/2 left-1/2 grid size-3.5 -translate-1/2 place-items-center rounded-full border border-ink/30 bg-white">
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        </div>

        <div className="flex flex-col items-center">
          <p className="inline-flex items-center gap-3 rounded-[4px] bg-ink py-2.5 pr-5 pl-2.5 text-[16px] font-semibold tracking-[-0.01em] text-white shadow-[0_20px_40px_-20px_rgba(5,5,5,0.5)] min-[760px]:text-[18px]">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-[4px] bg-accent">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
            Forward Deployed AI Engineer
          </p>
          <p className="mt-5 text-[13px] font-semibold tracking-[0.24em] text-accent uppercase">
            Build <span aria-hidden="true" className="mx-1.5 text-ink/30">•</span> Deploy{" "}
            <span aria-hidden="true" className="mx-1.5 text-ink/30">•</span> Solve
          </p>
        </div>
      </div>
    </section>
  );
}
