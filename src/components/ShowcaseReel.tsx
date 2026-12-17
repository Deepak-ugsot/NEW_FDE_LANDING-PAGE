"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { introVideo } from "@/lib/site";

type Props = {
  /** Course thumbnail shown in the browser window. */
  thumbnail?: string;
  /** Screen recording played on the phone. */
  video?: string;
  poster?: string;
};

const URL_TEXT = "sot.upgrad.com/courses/fde";

/* Modules shown in the placeholder feed on the phone. */
const FEED = [
  { phase: "01", title: "What is a Forward Deployed Engineer?", tone: "ink" },
  { phase: "02", title: "LLM Engineering", tone: "red" },
  { phase: "02", title: "RAG Engineering", tone: "navy" },
  { phase: "03", title: "Agent Architecture", tone: "ink" },
  { phase: "03", title: "MCP", tone: "red" },
  { phase: "06", title: "LLMOps", tone: "navy" },
  { phase: "07", title: "AI at Scale", tone: "ink" },
  { phase: "09", title: "Technical Discovery", tone: "red" },
] as const;

const TONES = {
  ink: "radial-gradient(90% 120% at 85% 20%, rgba(230,22,31,0.55), transparent 60%), #0b0b0e",
  red: "radial-gradient(90% 120% at 15% 90%, rgba(255,255,255,0.18), transparent 60%), linear-gradient(135deg, #e6161f, #8f0c12)",
  navy: "radial-gradient(90% 120% at 85% 15%, rgba(230,22,31,0.45), transparent 55%), #1b2559",
} as const;

export default function ShowcaseReel({ thumbnail, video, poster }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const loadedRef = useRef(false);

  // Only play while the reel is on screen; load the video the first time it is.
  // With reduced motion it starts paused, and the visitor can still press play.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !loadedRef.current) {
          loadedRef.current = true;
          setLoaded(true);
          if (reduce) setUserPaused(true);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && !userPaused;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, loaded]);

  return (
    <figure
      ref={rootRef}
      data-paused={playing ? undefined : ""}
      className="reel overflow-hidden rounded-[4px] bg-[#f5f5f4] ring-1 ring-line"
    >
      {/* Browser window with the course thumbnail */}
      <div className="reel-browser">
        <div className="reel-chrome" aria-hidden="true">
          <span className="reel-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="reel-url">{URL_TEXT}</span>
        </div>
        <div className="reel-screen">
          {introOpen ? (
            <iframe
              src={`https://drive.google.com/file/d/${introVideo.driveId}/preview`}
              title={introVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          ) : thumbnail ? (
            <button
              type="button"
              onClick={() => {
                setIntroOpen(true);
                setUserPaused(true); // let the intro have the stage
              }}
              aria-label={`Play video: ${introVideo.title}`}
              className="group absolute inset-0 block cursor-pointer"
            >
              <Image
                src={thumbnail}
                alt=""
                fill
                sizes="(min-width: 1264px) 864px, (min-width: 640px) 72vw, 90vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(5,5,5,0.55))]" />
              <span className="absolute bottom-[4cqw] left-[4cqw] text-white">
                <span className="text-left leading-tight [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
                  <span className="block text-[max(11px,2.1cqw)] font-semibold tracking-[-0.02em]">Watch the course intro</span>
                  <span className="block text-[max(9px,1.5cqw)] text-white/80">Vishwa Mohan on the FDE program</span>
                </span>
              </span>
            </button>
          ) : (
            <ThumbnailPlaceholder />
          )}
        </div>
      </div>

      {/* Phone with the playlist scroll recording */}
      <div className="reel-phone">
        <div className="reel-phone-screen">
          {video ? (
            <video
              ref={videoRef}
              src={loaded ? video : undefined}
              poster={poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label="Screen recording: scrolling through the free course playlist on YouTube"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <FeedPlaceholder />
          )}
          <span aria-hidden="true" className="reel-island" />
        </div>
      </div>

      <figcaption className="reel-caption">
        <strong className="font-semibold text-ink">Course intro</strong>{" "}
        <span className="text-[#7a7a7a]">with Vishwa Mohan, Founder &amp; CEO</span>
      </figcaption>

      <button
        type="button"
        onClick={() => setUserPaused((p) => !p)}
        aria-label={playing ? "Pause the preview" : "Play the preview"}
        className="absolute bottom-3 left-[5cqw] grid size-9 place-items-center rounded-full bg-ink text-white shadow-[0_6px_16px_-6px_rgba(5,5,5,0.5)] transition-transform hover:scale-105 sm:right-4 sm:bottom-4 sm:left-auto sm:size-10"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M9 6v12M15 6v12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-[18px] translate-x-px" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        )}
      </button>
    </figure>
  );
}

/* Stand-in thumbnail until public/showcase/desktop-thumbnail.* exists. */
function ThumbnailPlaceholder() {
  return (
    <div className="reel-thumb absolute inset-0 flex items-center text-white" aria-hidden="true">
      <div className="relative z-10 w-[64%] pl-[7cqw]">
        <p className="text-[1.35cqw] font-semibold tracking-[0.32em] text-[#ff5a61] uppercase">Free on YouTube</p>
        <p className="mt-[2.2cqw] text-[5.6cqw] leading-[1.02] font-bold tracking-[-0.045em]">
          AI that moves from <span className="text-accent">Demo to Deployment.</span>
        </p>
        <p className="mt-[2cqw] max-w-[40cqw] text-[1.55cqw] leading-snug text-white/70">
          The complete AI Forward Deployed Engineer course. 9 phases, 47 modules, taught by Vishwa Mohan.
        </p>
        <div className="mt-[3cqw] flex gap-[1.2cqw] text-[1.3cqw] font-medium">
          <span className="flex items-center gap-[0.7cqw] rounded-[0.5cqw] bg-white px-[1.8cqw] py-[1cqw] text-ink">
            <svg viewBox="0 0 24 24" className="size-[1.4cqw]" fill="currentColor">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
            Watch free
          </span>
          <span className="rounded-[0.5cqw] px-[1.8cqw] py-[1cqw] ring-1 ring-white/40">View curriculum</span>
        </div>
      </div>
      <div className="absolute top-1/2 right-[11cqw] grid size-[13cqw] -translate-y-1/2 place-items-center rounded-full bg-accent shadow-[0_0_0_2cqw_rgba(230,22,31,0.18),0_0_0_4.5cqw_rgba(230,22,31,0.08)]">
        <svg viewBox="0 0 24 24" className="ml-[0.6cqw] size-[5cqw]" fill="#fff">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </div>
    </div>
  );
}

/* Stand-in playlist scroll until public/showcase/mobile-preview.* exists. */
function FeedPlaceholder() {
  const item = (f: (typeof FEED)[number], key: string) => (
    <li key={key} className="pb-[6cqw]">
      <div className="relative aspect-video overflow-hidden" style={{ background: TONES[f.tone] }}>
        <div className="absolute inset-x-[5cqw] bottom-[4.5cqw] text-white">
          <p className="text-[3cqw] font-semibold tracking-[0.2em] text-white/70">PHASE {f.phase}</p>
          <p className="mt-[1cqw] line-clamp-2 text-[6.4cqw] leading-[1.05] font-bold tracking-[-0.03em]">{f.title}</p>
        </div>
        <span className="absolute top-[4cqw] right-[4cqw] grid size-[8cqw] place-items-center rounded-full bg-white/95">
          <svg viewBox="0 0 24 24" className="ml-[0.4cqw] size-[4cqw]" fill="#e6161f">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        </span>
      </div>
      <div className="mt-[3cqw] flex gap-[3cqw] px-[4cqw]">
        <span className="mt-[0.5cqw] grid size-[8cqw] flex-none place-items-center rounded-full bg-accent text-[3.6cqw] font-bold text-white">
          u
        </span>
        <div className="min-w-0">
          <p className="line-clamp-2 h-[2.5em] text-[4.2cqw] leading-[1.25] font-semibold text-ink">
            {f.title} | AI Forward Deployed Engineer
          </p>
          <p className="mt-[0.8cqw] truncate text-[3.4cqw] text-[#6b6b6b]">upGrad School of Technology</p>
        </div>
      </div>
    </li>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-white" aria-hidden="true">
      <div className="flex h-[13cqw] flex-none items-end justify-between px-[7cqw] pb-[1.5cqw] text-[4cqw] font-semibold text-ink">
        <span>9:41</span>
        <span className="flex items-center gap-[1.4cqw]">
          <span className="flex items-end gap-[0.6cqw]">
            <i className="h-[1.6cqw] w-[0.9cqw] rounded-[0.3cqw] bg-ink" />
            <i className="h-[2.3cqw] w-[0.9cqw] rounded-[0.3cqw] bg-ink" />
            <i className="h-[3cqw] w-[0.9cqw] rounded-[0.3cqw] bg-ink" />
          </span>
          <span className="h-[3cqw] w-[6cqw] rounded-[0.8cqw] border-[0.4cqw] border-ink p-[0.4cqw]">
            <i className="block h-full w-3/4 rounded-[0.3cqw] bg-ink" />
          </span>
        </span>
      </div>

      <div className="flex flex-none items-center justify-between px-[4cqw] py-[2.5cqw]">
        <span className="flex items-center gap-[1.6cqw] text-[5cqw] font-bold tracking-[-0.03em] text-ink">
          <span className="grid h-[5.2cqw] w-[7.4cqw] place-items-center rounded-[1.4cqw] bg-accent">
            <svg viewBox="0 0 24 24" className="size-[3.4cqw]" fill="#fff">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          </span>
          upGrad SOT
        </span>
        <svg viewBox="0 0 24 24" className="size-[5cqw] text-ink" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </div>

      <div className="flex flex-none gap-[1.8cqw] overflow-hidden px-[4cqw] pb-[3cqw] text-[3.4cqw] font-medium whitespace-nowrap">
        {["All", "AI Agents", "Python", "Cloud", "DevOps"].map((c, i) => (
          <span
            key={c}
            className={`rounded-[1.4cqw] px-[2.8cqw] py-[1.2cqw] ${i === 0 ? "bg-ink text-white" : "bg-[#f1f1f1] text-ink"}`}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <ul className="reel-feed">
          {FEED.map((f, i) => item(f, `a${i}`))}
          {FEED.map((f, i) => item(f, `b${i}`))}
        </ul>
      </div>

      <span className="absolute bottom-[2cqw] left-1/2 h-[1.2cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-ink/85" />
    </div>
  );
}
