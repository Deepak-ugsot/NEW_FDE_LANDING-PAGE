import FdeFlow from "@/components/FdeFlow";
import HeroParticles from "@/components/HeroParticles";
import { ArrowSwap, DownloadIcon, Laurel, StarIcon } from "@/components/icons";
import { applyHref, site } from "@/lib/site";

const rating = { score: "4.9", outOf: "5", learners: "1,200+" };

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      // Pulled up under the transparent navbar, as on the reference site,
      // so the pinstripe backdrop runs behind the nav too.
      className="hero-bg relative isolate -mt-(--nav-h) overflow-hidden px-(--side) pt-[calc(var(--nav-h)+clamp(32px,3.6vw,56px))] pb-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-y-6 min-[1000px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] min-[1000px]:gap-x-8">
        <div className="@container relative z-10 flex flex-col items-start">
          <p className="animate-rise flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] text-ink min-[760px]:text-[22px]">
            <span aria-hidden="true" className="block h-6 w-[3px] skew-x-[-18deg] rounded-full bg-accent min-[760px]:h-7" />
            {site.name}
          </p>

          {/* Always two lines: "Demo to Deployment." is ~10.3em wide, so 9.4% of
              the column's width (cqi) keeps it on one line at every size. */}
          <h1
            id="hero-title"
            className="animate-rise mt-6 text-[min(9.4cqi,72px)] leading-[1.06] font-semibold tracking-[-0.045em] whitespace-nowrap text-ink [animation-delay:100ms]"
          >
            AI that moves from{" "}
            <span className="block text-accent">Demo to Deployment.</span>
          </h1>

          <p className="animate-rise mt-5 text-lg leading-snug font-semibold tracking-[-0.025em] text-ink [animation-delay:200ms] min-[760px]:mt-5 min-[760px]:text-2xl">
            by upGrad School of Technology with{" "}
            <span className="whitespace-nowrap text-accent">{site.mentor.name}</span>
          </p>

          <p className="animate-rise mt-4 max-w-[640px] text-[17px] leading-7 text-pretty text-[#3f3f46] [animation-delay:260ms] min-[760px]:text-xl min-[760px]:leading-8">
            Learn how to take AI from an interesting prototype to a system that works inside a real business.
          </p>

          <div className="animate-rise mt-9 flex w-full flex-col gap-3 [animation-delay:360ms] sm:w-auto sm:flex-row sm:gap-4">
            <a href={applyHref} className="btn btn-rim btn-dark min-h-14 w-full px-7 text-[17px] sm:w-auto">
              Explore the program
              <ArrowSwap />
            </a>
            {/* TODO: wire to the brochure download / lead form. */}
            <button type="button" className="btn btn-rim btn-light min-h-14 w-full px-7 text-[17px] sm:w-auto">
              <DownloadIcon className="size-5" />
              Download brochure
            </button>
          </div>

          <div className="animate-rise mt-8 flex items-center gap-3 [animation-delay:460ms] sm:gap-4">
            <Laurel className="hidden h-12 w-auto text-ink/55 sm:block" />
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-4">
              <span className="sr-only">
                Rated {rating.score} out of {rating.outOf} by {rating.learners} learners
              </span>
              <span aria-hidden="true" className="text-[22px] font-bold tracking-[-0.03em] text-ink tabular-nums sm:text-2xl">
                {rating.score}
                <span className="font-medium text-ink/45"> / {rating.outOf}</span>
              </span>
              <span aria-hidden="true" className="flex gap-0.5 text-accent drop-shadow-[0_1px_1px_rgba(230,22,31,0.25)]">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className="size-[18px] sm:size-5" />
                ))}
              </span>
              <span aria-hidden="true" className="hidden h-7 w-px bg-ink/15 sm:block" />
              <span aria-hidden="true" className="w-full text-base text-ink-soft sm:w-auto sm:text-lg">
                From <strong className="font-semibold text-ink">{rating.learners}</strong> learners
              </span>
            </p>
            <Laurel className="hidden h-12 w-auto -scale-x-100 text-ink/55 sm:block" />
          </div>
        </div>

        {/* Particles: SDE becomes FDE, then the three roles an FDE combines. */}
        <p className="sr-only">
          From software development engineer to forward deployed engineer: a role that combines a software engineer, a
          platform engineer and a solutions architect.
        </p>
        <div className="animate-rise relative -mx-(--side) h-[clamp(260px,72vw,440px)] [animation-delay:300ms] min-[1000px]:mr-[calc(-1*var(--side))] min-[1000px]:ml-0 min-[1000px]:h-[560px]">
          <HeroParticles />
        </div>
      </div>

      <div className="animate-rise relative z-10 mx-auto mt-12 w-full max-w-[1200px] [animation-delay:560ms] min-[760px]:mt-12">
        <FdeFlow />
      </div>
    </section>
  );
}
