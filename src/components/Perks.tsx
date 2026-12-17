import PerksStage, { type Perk } from "@/components/PerksStage";

/*
 * What ₹99 unlocks. Laid out like "Here's what we do, and where prices start"
 * on xql.group: a ruled list of what you get on the left, and a sticky dark display on the right whose particles morph into
 * a scene for the active row (see PerksStage, PerksCanvas, lib/perk-scenes).
 */

const perks: Perk[] = [
  {
    name: "Video lessons",
    line: "Every lesson of the program, free to watch on YouTube. No sign-up, no card.",
    scene: "video",
  },
  {
    name: "Structured notes",
    line: "Module-by-module notes that follow the videos, so you revise in minutes instead of rewatching hours.",
    scene: "notes",
  },
  {
    name: "Practice projects",
    line: "Hands-on projects for every module, so you build the systems yourself instead of only watching them being built.",
    scene: "projects",
  },
  {
    name: "Learning platform",
    line: "One place for the whole course: lessons, notes, projects and your progress.",
    scene: "platform",
  },
  {
    name: "Community",
    line: "Learn alongside other engineers on the same path. Ask questions, share what you build and get unstuck faster.",
    scene: "community",
  },
  {
    name: "Job-related information",
    line: "Hear about FDE and applied-AI roles as you work through the program.",
    scene: "jobs",
  },
  {
    name: "Certificate",
    line: "Finish the program and earn a certificate you can add to your resume and LinkedIn profile.",
    scene: "certificate",
  },
];

export default function Perks() {
  return (
    <section
      id="why-paid"
      aria-labelledby="why-paid-title"
      className="px-(--side) pb-[clamp(8px,1.5vw,20px)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 grid gap-5 min-[760px]:mb-14 min-[1100px]:grid-cols-[minmax(0,1fr)_340px] min-[1100px]:items-end min-[1100px]:gap-16">
          <div>
            <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
              <span aria-hidden="true" className="font-semibold text-accent">
                /
              </span>
              What ₹99 unlocks
            </p>
            <h2
              id="why-paid-title"
              className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
            >
              Watch it FREE. <span className="text-accent">Unlock the full experience for ₹99.</span>
            </h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-relaxed text-body min-[760px]:text-[17px]">
            The lessons stay free on YouTube. ₹99 (incl. of GST) unlocks 3 months of everything that turns
            watching into doing.
          </p>
        </header>

        <PerksStage perks={perks} />
      </div>
    </section>
  );
}
