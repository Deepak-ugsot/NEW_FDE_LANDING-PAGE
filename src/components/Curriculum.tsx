import CurriculumTrack from "@/components/CurriculumTrack";
import { curriculum } from "@/lib/curriculum";

/*
 * "The structured FDE curriculum you'll follow." A dark band laid out like
 * the "How a project runs" section on pentaclay.com: heading, phase tabs,
 * then a draggable row of phase cards that runs to both edges of the screen
 * (see CurriculumTrack). Content: src/lib/curriculum.ts, from the live
 * course page.
 */

export default function Curriculum() {
  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-title"
      className="bg-[#0b0b0b] py-[clamp(64px,9vw,120px)] text-white"
    >
      <header className="mb-10 px-(--side) min-[760px]:mb-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-white min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Curriculum
          </p>
          <h2
            id="curriculum-title"
            className="mt-4 max-w-[640px] text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            The structured FDE curriculum <span className="text-accent">you&apos;ll follow.</span>
          </h2>
        </div>
      </header>

      <CurriculumTrack phases={curriculum} />
    </section>
  );
}
