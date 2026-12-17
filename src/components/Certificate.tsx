import Image from "next/image";

/*
 * Certificate of completion: the promise on the left, a sample of the
 * actual certificate on the right, lifted off a dotted panel. Image: public/images/certificate/.
 */

const steps = [
  { n: "01", label: "Complete the modules" },
  { n: "02", label: "Build the projects" },
  { n: "03", label: "Get your certificate" },
];

export default function Certificate() {
  return (
    <section
      id="certificate"
      aria-labelledby="certificate-title"
      className="px-(--side) pb-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 border-t border-line pt-[clamp(48px,5vw,72px)] min-[960px]:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] min-[960px]:gap-10 min-[1100px]:gap-14">
        <div>
          <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            Certificate
          </p>
          <h2
            id="certificate-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-pretty text-ink min-[760px]:text-[44px] min-[960px]:text-[40px] min-[1100px]:text-[46px]"
          >
            <span className="block">Finish the program.</span>
            <span className="text-accent">Earn the certificate.</span>
          </h2>
          <p className="mt-5 max-w-[480px] text-[16px] leading-relaxed text-body min-[760px]:text-[17px]">
            Successfully complete the modules and the projects, and upGrad
            School of Technology issues a certificate with your name on it — one
            more line on your profile that says you have built this, not just
            watched it.
          </p>

          <ol className="mt-8 grid max-w-[480px] grid-cols-3 border-t border-line">
            {steps.map((step, i) => (
              <li
                key={step.n}
                className={`pt-4 ${i > 0 ? "border-l border-line pl-4" : "pr-4"}`}
              >
                <span className="block text-[13px] font-semibold text-accent">
                  {step.n}
                </span>
                <span className="mt-1 block text-[14px] leading-snug font-medium text-ink min-[760px]:text-[15px]">
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <figure className="relative isolate overflow-hidden rounded-[4px] bg-[#f7f7f5] p-[4%]">
          <div
            aria-hidden="true"
            className="flow-dots absolute inset-0 -z-10"
          />
          <Image
            src="/images/certificate/fde-certificate-sample.webp"
            alt="Sample certificate of completion for the AI Forward Deployed Engineer Program by upGrad School of Technology, signed by Vishwa Mohan, Founder & CEO"
            width={2000}
            height={1413}
            sizes="(min-width: 1240px) 720px, (min-width: 960px) 58vw, 92vw"
            className="relative h-auto w-full rounded-[4px] shadow-[0_0_0_1px_rgba(5,5,5,0.06),0_24px_50px_-24px_rgba(20,32,48,0.45)]"
          />
          <figcaption className="sr-only">
            Sample certificate. Yours carries your name.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
