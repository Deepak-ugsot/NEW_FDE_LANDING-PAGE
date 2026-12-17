import Image from "next/image";
import { site } from "@/lib/site";

/*
 * "Meet your mentor." Laid out like the "From the founder" card on
 * pentaclay.com: one bordered card with a heading on top, the story on the
 * left (bio, facts, past companies, LinkedIn) and a portrait on a tinted,
 * dotted panel on the right. Content, photo and logos: the live course page (#mentor).
 */

const facts = [
  { value: "Top 40", label: "CIOs ’23" },
  { value: "IIT (BHU)", label: "Graduate" },
  { value: "Founder & CEO", label: "upGrad School of Technology" },
];

const companies = [
  { name: "Oracle", src: "/images/mentor/oracle.svg", w: 231, h: 30, cls: "h-[15px] min-[760px]:h-4" },
  { name: "Walmart", src: "/images/mentor/walmart.svg", w: 1024, h: 241, cls: "h-[22px] min-[760px]:h-6" },
  { name: "PayPal", src: "/images/mentor/paypal.svg", w: 204, h: 190, cls: "h-7 min-[760px]:h-8" },
  { name: "LinkedIn", src: "/images/mentor/linkedin.svg", w: 568, h: 144, cls: "h-[22px] min-[760px]:h-6" },
  { name: "Physics Wallah", src: "/images/mentor/physics-wallah.svg", w: 822, h: 826, cls: "h-7 min-[760px]:h-8" },
];

export default function Mentor() {
  const { name, role, linkedin } = site.mentor;
  return (
    <section id="mentor" aria-labelledby="mentor-title" className="px-(--side) pt-[clamp(72px,9vw,128px)] pb-[clamp(56px,6vw,88px)]">
      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-8 rounded-[4px] border border-line bg-white p-6 min-[760px]:p-10 min-[900px]:grid-cols-[minmax(0,1fr)_280px] min-[1100px]:grid-cols-[minmax(0,1fr)_380px] min-[1100px]:gap-x-20 min-[1100px]:p-16">
        <header className="min-[900px]:col-span-2">
          <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Meet your mentor
          </p>
          <h2
            id="mentor-title"
            className="mt-4 max-w-[720px] text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Learn from someone who has <span className="text-accent">built at scale.</span>
          </h2>
        </header>

        {/* Portrait: right column on desktop, under the heading on mobile. */}
        <div className="relative aspect-[4/5] w-full max-w-[360px] self-start overflow-hidden rounded-[4px] bg-[#fdece7] min-[900px]:col-start-2 min-[900px]:row-start-2 min-[900px]:max-w-none">
          <div aria-hidden="true" className="flow-dots absolute inset-0" />
          <Image
            src="/images/mentor/vishwa-mohan.webp"
            alt={`${name}, ${role}`}
            fill
            sizes="(min-width: 1100px) 380px, (min-width: 900px) 280px, 360px"
            className="object-contain object-bottom"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-8 min-[900px]:col-start-1 min-[900px]:row-start-2">
          <p className="max-w-[34em] text-[18px] leading-[1.6] text-body text-pretty min-[760px]:text-[20px]">
            {name} is the Founder &amp; CEO of upGrad School of Technology. Before that, he worked at Oracle, Walmart,
            PayPal, LinkedIn and PW.
          </p>

          <dl className="grid gap-5 min-[520px]:grid-cols-3 min-[520px]:gap-6">
            {facts.map((f) => (
              <div key={f.label} className="border-l-2 border-accent pl-4">
                <dt className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink min-[760px]:text-[24px]">
                  {f.value}
                </dt>
                <dd className="mt-1 text-[14px] leading-[1.4] text-body">{f.label}</dd>
              </div>
            ))}
          </dl>

          <div className="border-t border-line pt-6">
            <p className="mb-5 text-[12px] font-medium tracking-[0.06em] text-ink/50 uppercase">Past experience</p>
            <ul className="flex flex-wrap items-center gap-x-9 gap-y-5">
              {companies.map((c) => (
                <li key={c.name}>
                  <Image
                    src={c.src}
                    alt={c.name}
                    width={c.w}
                    height={c.h}
                    className={`w-auto ${c.cls}`}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 border-t border-line pt-6">
            <p>
              <b className="block text-[18px] leading-[1.3] font-semibold tracking-[-0.01em] text-ink">{name}</b>
              <span className="mt-1 block text-[14px] text-body">{role}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-rim btn-dark min-h-[46px] gap-2.5 px-5"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                </svg>
                Connect on LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
