import type { CSSProperties } from "react";
import UpdatesForm from "@/components/UpdatesForm";

/*
 * Sits just above the FAQ. Laid out like the "Before the demo, customers
 * check your site" section on pentaclay.com: a centred heading, the questions
 * learners ask as tilted tags that straighten on hover (taken from the FAQ),
 * then one card, with a slowly turning rim, holding the "Want cohort dates and
 * program updates?" form (moved here from the footer).
 */

const questions = [
  { q: "Who is this program for?", tone: "bg-[#fdece7] text-[#8a1a12]", r: -2 },
  { q: "Do I need AI experience?", tone: "bg-[#ecf5ed] text-[#2e5631]", r: 1.5 },
  { q: "Is it really free?", tone: "bg-[#eaf0fb] text-[#23426b]", r: -1 },
  { q: "What does ₹99 include?", tone: "bg-[#fdece7] text-[#8a1a12]", r: 2 },
  { q: "Will I get a certificate?", tone: "bg-[#ecf5ed] text-[#2e5631]", r: -1.5 },
  { q: "Does it guarantee placement?", tone: "bg-[#eaf0fb] text-[#23426b]", r: 1 },
];

export default function Updates() {
  return (
    <section id="updates" aria-labelledby="updates-title" className="px-(--side)">
      <div className="mx-auto max-w-[1080px]">
        <header className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Before you start
          </p>
          <h2
            id="updates-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Before you enrol, you&apos;ll have questions.{" "}
            <span className="text-accent">We have the answers.</span>
          </h2>
        </header>

        <ul className="mx-auto mt-8 flex max-w-[860px] flex-wrap justify-center gap-x-3 gap-y-3.5 min-[760px]:mt-10">
          {questions.map((x) => (
            <li
              key={x.q}
              style={{ "--r": `${x.r}deg` } as CSSProperties}
              className={`upd-q rounded-[4px] px-4 py-2.5 text-[14px] font-medium min-[760px]:text-[16px] ${x.tone}`}
            >
              {x.q}
            </li>
          ))}
        </ul>

        <div className="upd-card relative mt-10 rounded-[4px] px-5 py-8 min-[760px]:mt-12 min-[760px]:px-10 min-[760px]:py-11 min-[1100px]:px-14 min-[1100px]:py-12">
          <div aria-hidden="true" className="flow-dots pointer-events-none absolute inset-0" />
          <div className="relative text-center">
            <h3 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-ink min-[760px]:text-[30px]">
              Want cohort dates and program updates?
            </h3>
            <p className="mx-auto mt-2 max-w-[520px] text-[15px] leading-relaxed text-body text-pretty min-[760px]:text-[16px]">
              Leave your details and we&apos;ll keep you posted on new cohorts and what&apos;s changing in the program.
            </p>
          </div>
          <div className="relative">
            <UpdatesForm />
          </div>
        </div>
      </div>
    </section>
  );
}
