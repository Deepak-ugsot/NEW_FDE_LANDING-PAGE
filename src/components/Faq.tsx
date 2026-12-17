import { applyHref } from "@/lib/site";

/*
 * "Frequently asked questions." Same layout and questions as the live course
 * page (#faq): heading, line and Apply button on the left (sticky on wide
 * screens), the questions on the right with one open at a time. Drawn in this
 * site's theme. Built on <details name="faq">, so it opens and closes without
 * JavaScript and every answer is in the HTML; the FAQPage JSON-LD repeats it
 * for search engines.
 */

const gst = "₹99 (incl. of GST)";

const faqs = [
  {
    q: "Who is this program for?",
    a: "Engineers who want to take AI from a promising demo to a system a real business runs on: scoping the problem with the client, building across the stack, shipping it into their environment and owning the outcome.",
  },
  {
    q: "What exactly is a Forward Deployed Engineer?",
    a: "An engineer who works embedded with the customer. The role began at Palantir, and today OpenAI, Anthropic and Salesforce are building FDE teams, because AI only pays off once it works inside a real business.",
  },
  {
    q: "Do I need prior AI or machine learning experience?",
    a: "No. The curriculum starts with the FDE role and Python fundamentals, then builds up through LLMs, RAG and agents to deployment, system design and the FDE craft.",
  },
  {
    q: "How long is the program?",
    a: `The whole course content in the 9 phases is FREE on YouTube. When you purchase the LMS for ${gst} for 3 months, you get access to 23 hands-on projects that take their due time to complete.`,
  },
  {
    q: "What will I build?",
    a: `When you buy the LMS for ${gst} for 3 months, you get access to 23 hands-on labs across the phases, from a Northstar data pipeline and orders API to an AI support copilot, an enterprise support agent and a full production deployment, plus an Autonomous Business Operations Agent project.`,
  },
  {
    q: "Who teaches the program?",
    a: "Vishwa Mohan, Founder & CEO, upGrad School of Technology. Before that he worked at Oracle, Walmart, PayPal, LinkedIn and PW.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. You'll get a certificate of completion from upGrad School of Technology once you successfully complete the course, assignments, and projects.",
  },
  {
    q: "Does the program guarantee placement?",
    a: "No. Paid learners can see relevant openings, such as Forward Deployed Engineer and AI Solutions Engineer roles, in the LMS. The program doesn't promise placement or a particular salary.",
  },
  {
    q: "Is the program really free?",
    a: `Yes. All the course content is free on YouTube. You pay only if you want the full FDE experience via the LMS, which costs ${gst} for 3 months.`,
  },
  {
    q: "What does the ₹99 fee include?",
    a: `For ${gst} you get 3 months of access to structured videos, notes, assignments, project code files, the learning platform, the learner community, job-related information, and a certificate of completion.`,
  },
  {
    q: "What happens after the 3 months?",
    a: "The access to the LMS expires. If a learner renews after 3 months, they get access to the content back along with access to the community.",
  },
  {
    q: "Is there a refund policy?",
    a: "No. Fees once paid are non-refundable.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-(--side) py-[clamp(72px,9vw,128px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto grid max-w-[1200px] gap-10 min-[960px]:grid-cols-[minmax(0,360px)_minmax(0,1fr)] min-[960px]:gap-14 min-[1100px]:grid-cols-[minmax(0,400px)_minmax(0,1fr)] min-[1100px]:gap-20">
        <div className="self-start min-[960px]:sticky min-[960px]:top-[calc(var(--nav-h)+40px)]">
          <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            FAQ
          </p>
          <h2
            id="faq-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            Frequently asked <span className="text-accent">questions</span>
          </h2>
          <p className="mt-4 max-w-[400px] text-[16px] leading-relaxed text-body text-pretty min-[760px]:text-[17px]">
            Everything you need to know before you start. Still unsure? Apply and we&apos;ll get in touch.
          </p>
          <a href={applyHref} className="btn btn-rim btn-dark mt-7 min-h-[46px] px-5">
            Apply now
          </a>
        </div>

        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="faq-item group border-b border-line">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_32px] items-center gap-6 py-5 text-[17px] leading-[1.35] font-medium tracking-[-0.015em] text-ink transition-colors group-open:text-accent hover:text-accent min-[760px]:py-6 min-[760px]:text-[19px]">
                {f.q}
                <span
                  aria-hidden="true"
                  className="faq-ico relative size-8 justify-self-end rounded-[4px] bg-white ring-1 ring-line transition-colors duration-300 ring-inset group-open:bg-accent group-open:ring-0"
                />
              </summary>
              <p className="max-w-[680px] pb-6 min-[760px]:pr-14 text-[16px] leading-[1.65] text-body text-pretty min-[760px]:text-[17px]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
