import fs from "node:fs";
import path from "node:path";
import ShowcaseReel from "@/components/ShowcaseReel";

/*
 * Course intro, laid out like the showreel on pentaclay.com: a browser
 * window holding the intro video (thumbnail first, plays on click), with a
 * phone beside it playing a screen recording of the YouTube playlist.
 *
 * Drop the real assets into public/showcase/ and they are picked up at
 * build time:
 *   desktop-thumbnail.(webp|jpg|png)   16:9 frame of the intro video
 *   mobile-preview.(mp4|webm)          portrait recording, ~9:19
 *   mobile-preview-poster.(webp|jpg)   first frame of the recording (optional)
 * Until then, a built-in placeholder is shown on each screen.
 */
const DIR = path.join(process.cwd(), "public", "showcase");

function findAsset(name: string, exts: string[]) {
  for (const ext of exts) {
    if (fs.existsSync(path.join(DIR, `${name}.${ext}`))) return `/showcase/${name}.${ext}`;
  }
  return undefined;
}

export default function Showcase() {
  const thumbnail = findAsset("desktop-thumbnail", ["webp", "jpg", "jpeg", "png", "avif"]);
  const video = findAsset("mobile-preview", ["mp4", "webm"]);
  const poster = findAsset("mobile-preview-poster", ["webp", "jpg", "jpeg", "png"]);

  return (
    <section
      id="course-intro"
      aria-labelledby="course-intro-title"
      className="reel-bg relative isolate px-(--side) pb-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2
          id="course-intro-title"
          className="max-w-[820px] text-[34px] leading-[1.06] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[48px] min-[1100px]:text-[56px]"
        >
          The program built to make you an{" "}
          <span className="whitespace-nowrap text-accent">industry-ready FDE.</span>
        </h2>
        <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-[#3f3f46] min-[760px]:text-xl">
          Designed for engineers who want to own AI deployments end to end, all the way into production.
        </p>
        <div className="mt-10 min-[760px]:mt-12">
          <ShowcaseReel thumbnail={thumbnail} video={video} poster={poster} />
        </div>
      </div>
    </section>
  );
}
