import Image from "next/image";
import Disclaimer from "@/components/Disclaimer";
import { applyHref, navLinks, site } from "@/lib/site";

/*
 * Footer, with the parts of the live course page: a red band that keeps
 * saying "Ready to become an FDE?", the logo, link columns, social links, the
 * legal line and the disclaimer. Drawn in this site's theme. (The updates
 * form lives in the Updates section, above the FAQ.)
 */

const links = {
  youtube: "https://www.youtube.com/@upGradSchoolofTechnology",
  linkedin: "https://www.linkedin.com/company/upgrad-school-of-technology/posts/",
  privacy: "https://sot.upgrad.com/privacy-policy",
  terms: "https://sot.upgrad.com/courses/fde/terms-and-conditions/",
};

function Star({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

function BandCopy() {
  return (
    <div className="flex shrink-0 items-center">
      {[0, 1, 2].map((i) => (
        <span key={i} className="flex items-center gap-4 pr-4 min-[760px]:gap-6 min-[760px]:pr-6">
          <span className="text-[22px] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap min-[760px]:text-[30px]">
            Ready to become an FDE?
          </span>
          <span className="inline-flex h-8 items-center rounded-[4px] bg-white px-3.5 text-[13px] font-medium text-ink min-[760px]:h-9 min-[760px]:text-[14px]">
            Apply now
          </span>
          <Star className="size-4 min-[760px]:size-5" />
        </span>
      ))}
    </div>
  );
}

/* The copyright year, worked out once when the page is prerendered. */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

const colHead = "mb-3 text-[12px] font-medium tracking-[0.06em] text-white/45 uppercase";
const colLink = "text-[15px] text-white/80 transition-colors hover:text-white";

export default async function Footer() {
  const year = await getYear();
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <a
        href={applyHref}
        aria-label="Ready to become an FDE? Apply now"
        className="foot-band group block overflow-hidden bg-accent py-4 text-white min-[760px]:py-5"
      >
        <span aria-hidden="true" className="foot-marq flex w-max">
          <BandCopy />
          <BandCopy />
        </span>
      </a>

      <div className="px-(--side)">
        <div className="mx-auto max-w-[1200px] pt-[clamp(40px,5vw,56px)]">
          <div className="grid gap-10 min-[960px]:grid-cols-[minmax(0,380px)_minmax(0,1fr)] min-[960px]:gap-14 min-[1100px]:gap-20">
            <div>
              <Image
                src="/images/upgrad-sot-logo-light.webp"
                alt={site.org.name}
                width={1200}
                height={369}
                sizes="160px"
                className="h-9 w-auto"
              />
              <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-white/60">
                Learn how to take AI from an interesting prototype to a system that works inside a real business.
              </p>
              <a href="#updates" className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                Get cohort dates and updates
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>

            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-x-8 gap-y-8 min-[640px]:grid-cols-3">
                <nav aria-label="Program">
                  <p className={colHead}>Program</p>
                  <ul className="grid gap-2">
                    {navLinks.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className={colLink}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div>
                  <p className={colHead}>Get started</p>
                  <ul className="grid gap-2">
                    <li>
                      <a href={applyHref} className={colLink}>
                        Apply now
                      </a>
                    </li>
                    <li>
                      {/* TODO: wire to the brochure download / lead form (same as the hero button). */}
                      <button type="button" className={`${colLink} cursor-pointer`}>
                        Download brochure
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="col-span-2 min-[640px]:col-span-1">
                  <p className={colHead}>Mentor</p>
                  <a href="#mentor" className="text-[15px] font-medium text-white transition-colors hover:text-accent">
                    {site.mentor.name}
                  </a>
                  <p className="mt-1.5 max-w-[220px] text-[14px] leading-snug text-white/55">{site.mentor.role}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2.5 rounded-[4px] border border-white/15 px-4 text-[15px] font-medium transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] text-accent" fill="currentColor">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                  YouTube
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2.5 rounded-[4px] border border-white/15 px-4 text-[15px] font-medium transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 text-[#0A66C2]" fill="currentColor">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 py-5 min-[760px]:mt-12">
            <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-white/55">
              <span>
                © {year} {site.name}
              </span>
              <a href={links.privacy} className="transition-colors hover:text-white">
                Privacy Statement
              </a>
              <a href={links.terms} className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </a>
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[14px] text-white/55">by {site.mentor.name}</span>
              <a
                href="#top"
                aria-label="Back to top"
                className="grid size-10 place-items-center rounded-[4px] border border-white/15 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M4 7l4-4 4 4" />
                </svg>
              </a>
            </div>
          </div>

          <Disclaimer />
        </div>
      </div>
    </footer>
  );
}
