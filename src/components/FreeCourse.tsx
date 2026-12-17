import Image from "next/image";
import { CalendarIcon, CodeIcon, LayersIcon } from "@/components/flow-icons";
import { ArrowSwap } from "@/components/icons";
import { unlockHref, youtube } from "@/lib/site";

/*
 * Free course + ₹99 upgrade, laid out like the case-study cards on
 * pentaclay.com: copy on one side, a dark media panel on the other, the
 * sides swapping on the second card, and a tinted facts strip at the
 * bottom of the copy. Thumbnails are from the FDE Full Course on YouTube
 * (public/images/free/).
 */

/** Red "play" badge, used as the YouTube mark. */
function PlayBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true" className={className}>
      <rect width="28" height="20" rx="5" fill="#e6161f" />
      <path d="M11.2 6v8l6.8-4z" fill="#fff" />
    </svg>
  );
}

/**
 * Video thumbnail filling its half of the card. On mobile it keeps the
 * thumbnail's 16:9 shape; side by side it takes the card's height, which
 * the column ratio keeps close to 16:9 so the artwork is barely cropped.
 */
function VideoPanel({
  src,
  alt,
  href,
  label,
}: {
  src: string;
  alt: string;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/panel relative block aspect-video overflow-hidden bg-[#0b0b0b] min-[900px]:aspect-auto"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1240px) 630px, (min-width: 900px) 52vw, 92vw"
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/panel:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover/panel:scale-110"
      >
        <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </span>
    </a>
  );
}

const unlocks = [
  { icon: CodeIcon, label: "Hands-on practice" },
  { icon: LayersIcon, label: "Extra resources" },
  { icon: CalendarIcon, label: "3 months access" },
];

const card =
  "grid overflow-hidden rounded-[4px] bg-white shadow-[inset_0_0_0_1px_#e6e6e6] min-[900px]:min-h-[330px] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]";
const cardFlip = "min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]";
const copy = "flex flex-col gap-4 p-6 min-[1100px]:px-9 min-[1100px]:py-8";

export default function FreeCourse() {
  return (
    <section
      id="free-course"
      aria-labelledby="free-course-title"
      className="px-(--side) pb-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-8 min-[760px]:mb-10">
          <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Start learning today
          </p>
          <h2
            id="free-course-title"
            className="mt-4 text-[34px] leading-[1.06] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Start free.{" "}
            <span className="text-accent">
              Go deeper when you&apos;re ready.
            </span>
          </h2>
        </header>

        <div className="grid gap-5 min-[900px]:gap-6">
          {/* Free on YouTube */}
          <article className={card}>
            <div className={`${copy} order-last min-[900px]:order-none`}>
              <p className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">
                Free on YouTube
                <PlayBadge className="h-[18px] w-[25px]" />
              </p>
              <h3 className="text-[28px] leading-[1.08] font-semibold tracking-[-0.04em] text-ink min-[760px]:text-[34px]">
                Free to watch.
                <span className="block text-accent">Yours to Build.</span>
              </h3>
              <p className="text-[16px] leading-snug text-[#3f3f46] min-[760px]:text-[17px]">
                The whole course content is FREE on YouTube.
              </p>
              <a
                href={youtube.lecture1}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-rim btn-dark min-h-12 self-start px-5 text-[15px]"
              >
                Watch free on YouTube
                <ArrowSwap />
              </a>

              <div className="mt-auto grid grid-cols-[auto_1px_1fr] items-center gap-4 rounded-[4px] bg-[#fdf0f1] px-4 py-3 sm:gap-5 sm:px-5">
                <PlayBadge className="h-7 w-10 drop-shadow-[3px_3px_0_rgba(230,22,31,0.15)]" />
                <span aria-hidden="true" className="h-9 w-px bg-ink/15" />
                <p className="leading-tight">
                  <b className="block text-[22px] font-semibold tracking-[-0.03em] text-ink">
                    100%
                  </b>
                  <span className="text-[15px] text-[#3f3f46]">
                    course content free
                  </span>
                </p>
              </div>
            </div>

            <VideoPanel
              src="/images/free/youtube.jpg"
              alt="FDE Full Course, Lecture 01: Forward Deployed Engineering deep dive, with Vishwa Mohan"
              href={youtube.lecture1}
              label="Watch Lecture 01 of the FDE Full Course on YouTube"
            />
          </article>

          {/* ₹99 platform access */}
          <article className={`${card} ${cardFlip}`}>
            <div className="relative aspect-video overflow-hidden bg-[#0b0b0b] min-[900px]:aspect-auto">
              <Image
                src="/images/free/laptop.jpg"
                alt="Code open on a laptop"
                fill
                sizes="(min-width: 1240px) 630px, (min-width: 900px) 52vw, 92vw"
                className="object-cover"
              />
            </div>

            <div className={`${copy} justify-center`}>
              <h3 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-ink min-[760px]:text-[24px]">
                Hands-on practice, extra resources at just{" "}
                <span className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
                  <span className="text-[40px] leading-none tracking-[-0.04em] text-accent min-[760px]:text-[44px]">
                    ₹99
                  </span>
                  <span className="text-[15px] font-medium tracking-normal text-ink/70">
                    (Incl. of GST)
                  </span>
                  <span>for 3 months.</span>
                </span>
              </h3>

              <a
                href={unlockHref}
                className="btn min-h-12 w-full bg-accent px-5 text-center text-[15px] font-semibold whitespace-normal text-white shadow-[0_12px_28px_-12px_rgba(230,22,31,0.7)] hover:bg-accent-deep"
              >
                <span className="flex flex-col leading-tight sm:flex-row sm:gap-1.5">
                  <span>
                    Unlock practice<span className="hidden sm:inline"> ·</span>
                  </span>
                  <span className="font-medium text-white/90 sm:font-semibold sm:text-white">
                    ₹99 (Incl. of GST) / 3 MONTHS
                  </span>
                </span>
                <ArrowSwap />
              </a>

              <ul className="grid grid-cols-3 rounded-[4px] bg-[#f6f5fa] px-1 py-3.5 sm:px-3">
                {unlocks.map(({ icon: Icon, label }, i) => (
                  <li
                    key={label}
                    className={`flex flex-col items-center gap-2 px-2 text-center sm:flex-row sm:gap-3 sm:text-left ${
                      i > 0 ? "border-l border-ink/12" : ""
                    }`}
                  >
                    <Icon className="size-6 shrink-0 text-accent" />
                    <span className="text-[13px] leading-tight text-ink sm:text-[14px]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
