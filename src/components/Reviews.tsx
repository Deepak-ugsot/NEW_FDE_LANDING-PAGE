import Image from "next/image";
import { reviews, type Review } from "@/lib/reviews";

/*
 * "Proof, not promises. What our learners say." Laid out like the section of
 * the same name on pentaclay.com: a centred heading over a 3 x 2 grid where
 * review cards and tinted number cards alternate. Reviews come from
 * src/lib/reviews.ts (samples for now); the numbers are the program's own
 * (curriculum and FAQ on the live course page).
 */

const stats = [
  { value: "47", unit: "modules", label: "across 9 phases, from Python to production", tone: "bg-[#ecf5ed]" },
  { value: "23", unit: "labs", label: "hands-on labs to build on the learning platform", tone: "bg-[#fdece7]" },
  { value: "₹99", unit: "", label: "full platform access for 3 months (incl. of GST)", tone: "bg-[#eaf0fb]" },
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .replace(/[^A-Za-z]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="relative flex flex-col gap-6 rounded-[4px] border border-line bg-white p-6 min-[760px]:p-7">
      <div className="flex items-center justify-between gap-3">
        <span aria-label="Rated 5 out of 5" className="text-[15px] tracking-[0.12em] text-accent" role="img">
          ★★★★★
        </span>
        {r.sample && (
          <span className="rounded-[4px] border border-dashed border-ink/25 px-2 py-0.5 text-[11px] font-medium tracking-[0.06em] text-ink/50 uppercase">
            Sample
          </span>
        )}
      </div>
      <blockquote className="text-[19px] leading-[1.4] font-medium tracking-[-0.015em] text-ink text-pretty min-[760px]:text-[20px]">
        “{r.quote}”
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3.5 border-t border-line pt-5">
        {r.photo ? (
          <Image src={r.photo} alt="" width={96} height={96} className="size-11 rounded-full object-cover" />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f3f3f1] text-[14px] font-semibold text-ink/70"
          >
            {initials(r.name)}
          </span>
        )}
        <span className="min-w-0">
          <b className="block text-[15px] leading-tight font-semibold text-ink">{r.name}</b>
          <span className="mt-0.5 block text-[14px] text-body">{r.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function StatCard({ s }: { s: (typeof stats)[number] }) {
  return (
    <div className={`flex min-h-[150px] flex-col justify-between gap-6 min-[760px]:min-h-[200px] min-[760px]:gap-8 rounded-[4px] p-6 min-[760px]:p-7 ${s.tone}`}>
      <p className="text-[44px] leading-none font-semibold tracking-[-0.04em] text-ink min-[760px]:text-[52px]">
        {s.value}
        {s.unit && <span className="ml-2 text-[20px] font-medium tracking-[-0.02em] text-ink/70">{s.unit}</span>}
      </p>
      <p className="max-w-[260px] text-[15px] leading-snug font-medium text-ink/80">{s.label}</p>
    </div>
  );
}

export default function Reviews() {
  // review, number, review / number, review, number
  const cells = [
    <ReviewCard key="r0" r={reviews[0]} />,
    <StatCard key="s0" s={stats[0]} />,
    <ReviewCard key="r1" r={reviews[1]} />,
    <StatCard key="s1" s={stats[1]} />,
    <ReviewCard key="r2" r={reviews[2]} />,
    <StatCard key="s2" s={stats[2]} />,
  ];

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="px-(--side) pb-[clamp(56px,6vw,88px)]">
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto mb-10 max-w-[760px] text-center min-[760px]:mb-12">
          <p className="flex items-center justify-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Reviews
          </p>
          <h2
            id="reviews-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Proof, not promises. <span className="text-accent">What our learners say.</span>
          </h2>
        </header>

        <div className="grid gap-3 min-[760px]:grid-cols-2 min-[760px]:gap-4 min-[1100px]:grid-cols-3">{cells}</div>
      </div>
    </section>
  );
}
