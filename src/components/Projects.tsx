import Image from "next/image";
import ProjectsWall from "@/components/ProjectsWall";

/*
 * "What you'll ship." Laid out like the "More of our work" wall on
 * pentaclay.com: a centred heading, then a full-bleed row of framed project
 * screens that drifts sideways forever (two copies of the list, so the loop
 * is seamless). It can also be dragged with the mouse, swiped or scrolled
 * sideways; see ProjectsWall. Images: public/images/projects/ (from the live FDE page).
 */

const projects = [
  {
    title: "AI Resume/Job-Description Matcher (ATS Scorer)",
    tags: ["AI Application", "Recruiting"],
    src: "/images/projects/ats-scorer.webp",
    alt: "A developer at a laptop beside a resume, a job description and an ATS score of 92 out of 100",
  },
  {
    title: "PickFlick — Group Movie Night Decision Solver",
    tags: ["Decision Solver", "Entertainment"],
    src: "/images/projects/pickflick.webp",
    alt: "Friends on a sofa choosing a film on a laptop, with genre preferences and a 95% group match",
  },
  {
    title: "AI Accessibility Auditor",
    tags: ["AI Application", "Web Accessibility"],
    src: "/images/projects/accessibility-auditor.webp",
    alt: "Accessibility audit dashboards showing an accessibility score of 87 and issues by category",
  },
  {
    title: "MindMapAI — AI Idea-to-Structure Visual Thinking Tool",
    tags: ["AI Application", "Productivity"],
    src: "/images/projects/mindmap-ai.webp",
    alt: "An idea typed in, processed by AI and turned into a structured mind map",
  },
  {
    title: "Employee Attendance & Payroll Processing Engine",
    tags: ["Processing Engine", "HR & Payroll"],
    src: "/images/projects/attendance-payroll.webp",
    alt: "A person on a laptop surrounded by attendance, payroll and salary breakdown panels",
  },
  {
    title: "Healthcare Appointment & Patient Queue Management System",
    tags: ["Management System", "Healthcare"],
    src: "/images/projects/healthcare-queue.webp",
    alt: "A smiling man at a laptop with appointment, patient queue and satisfaction dashboards",
  },
];

function Track({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="proj-track" aria-hidden={copy || undefined}>
      {projects.map((p, i) => (
        <li key={p.title} className="proj-card w-[min(80vw,340px)] shrink-0 min-[760px]:w-[540px] min-[1100px]:w-[600px]">
          <figure className="grid gap-4">
            <div className="proj-frame rounded-[6px] bg-ink p-1.5 shadow-[inset_0_0_0_1px_#2a2a2a,0_40px_70px_-40px_rgba(5,5,5,0.45)] min-[760px]:p-2">
              <div className="relative aspect-video overflow-hidden rounded-[4px] bg-[#f6f6f6]">
                <Image
                  src={p.src}
                  alt={copy ? "" : p.alt}
                  fill
                  sizes="(min-width: 1100px) 600px, (min-width: 760px) 540px, 80vw"
                  draggable={false}
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="pr-2">
              <span className="flex items-baseline gap-2.5">
                <span className="text-[13px] font-semibold text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-snug font-semibold tracking-[-0.01em] text-ink min-[760px]:text-[16px]">
                  {p.title}
                </span>
              </span>
              <span className="mt-1 block pl-[30px] text-[13px] text-ink/55 min-[760px]:text-[14px]">
                {p.tags.join(" · ")}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="pb-[clamp(72px,9vw,128px)]">
      <header className="mx-auto mb-10 max-w-[1200px] px-(--side) text-center min-[760px]:mb-12 min-[1100px]:px-0">
        <p className="flex items-center justify-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
          <span aria-hidden="true" className="font-semibold text-accent">
            /
          </span>
          Projects
        </p>
        <h2
          id="projects-title"
          className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
        >
          What you&apos;ll <span className="text-accent">ship.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-body min-[760px]:text-[17px]">
          Six real-world AI systems, built end to end, from the problem all the way into production.
        </p>
      </header>

      <ProjectsWall>
        <Track />
        <Track copy />
      </ProjectsWall>

    </section>
  );
}
