import Image from "next/image";

/*
 * "Why FDE": the demo-to-production gap, then the four things an FDE does.
 * Card photos are placeholders from Unsplash (free licence) in
 * public/images/why/; swap the files to change them.
 */
const pillars = [
  {
    label: "Discover",
    title: "Understand the problem",
    desc: "Work with stakeholders to find real business value.",
    img: "/images/why/discover.jpg",
    alt: "A team gathered around a laptop, discussing a problem",
    tint: "#fdece7",
  },
  {
    label: "Build",
    title: "Build the solution",
    desc: "Turn an idea into a working AI system.",
    img: "/images/why/build.jpg",
    alt: "Code on a dark screen",
    tint: "#eaf0fb",
  },
  {
    label: "Deploy",
    title: "Deploy it for real",
    desc: "Make it work in a real business environment.",
    img: "/images/why/deploy.jpg",
    alt: "Server racks in a data centre",
    tint: "#fdf5e8",
  },
  {
    label: "Iterate",
    title: "Own what happens next",
    desc: "Measure results, improve reliability, and keep it running.",
    img: "/images/why/iterate.jpg",
    alt: "Performance analytics dashboard on a laptop",
    tint: "#ecf5ed",
  },
];

export default function WhyFde() {
  return (
    <section
      id="why-fde"
      aria-labelledby="why-fde-title"
      className="px-(--side) pt-[clamp(24px,4vw,48px)] pb-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* The gap between a demo and production */}
        <div className="grid gap-8 min-[960px]:grid-cols-[minmax(0,1.15fr)_auto_minmax(0,1fr)] min-[960px]:gap-10 min-[1100px]:gap-14">
          <div>
            <p className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
              <span aria-hidden="true" className="font-semibold text-accent">
                /
              </span>
              Why Forward Deployed Engineering?
            </p>
            <h2
              id="why-fde-title"
              className="mt-6 text-[36px] leading-[1.06] font-semibold tracking-[-0.045em] text-ink min-[380px]:text-[40px] min-[760px]:text-[52px] min-[960px]:text-[46px] min-[1100px]:text-[54px]"
            >
              Building the demo <span className="block text-accent">is only the beginning.</span>
            </h2>
            <p className="mt-5 text-xl leading-snug text-[#3f3f46] min-[760px]:text-[24px]">
              AI can look impressive in a prototype.
            </p>
          </div>

          <span aria-hidden="true" className="hidden w-px self-stretch bg-line min-[960px]:block" />

          <div className="flex flex-col justify-center gap-7">
            <p className="text-[17px] leading-relaxed text-[#3f3f46] min-[760px]:text-xl min-[760px]:leading-[1.6]">
              The real challenge begins when you have to connect it to existing systems, work with imperfect data,
              handle real users, meet business requirements, and make it reliable enough to use every day.
            </p>
            <p className="text-[18px] leading-snug font-semibold tracking-[-0.02em] text-pretty text-ink min-[760px]:text-[19px]">
              That&rsquo;s where the <span className="text-accent">Forward Deployed Engineer</span> comes in.
            </p>
          </div>
        </div>

        {/* What an FDE does */}
        <h3 className="mt-[clamp(64px,9vw,120px)] text-center text-[30px] leading-tight font-semibold tracking-[-0.035em] text-ink min-[760px]:text-[40px]">
          From possibility to <span className="text-accent">production.</span>
        </h3>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 min-[760px]:mt-10 lg:grid-cols-4 lg:gap-3">
          {pillars.map((p, i) => (
            <li
              key={p.label}
              className="group flex flex-col overflow-hidden rounded-[4px] ring-1 ring-ink/[0.04] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(20,32,48,0.45)]"
              style={{ backgroundColor: p.tint }}
            >
              <div className="px-6 pt-6 pb-6 min-[1100px]:px-7">
                <p className="text-[13px] font-semibold tracking-[0.06em] text-ink/70 uppercase">
                  <span className="sr-only">Step {i + 1}: </span>
                  {p.label}
                </p>
                <p className="mt-2.5 text-[20px] leading-[1.18] font-bold tracking-[-0.025em] text-balance text-ink">
                  {p.title}
                </p>
                <p className="mt-3 text-[16px] leading-[1.45] text-[#3f3f46]">{p.desc}</p>
              </div>
              <div className="relative mx-3 mt-auto aspect-[16/10] overflow-hidden rounded-t-[3px] bg-ink/10">
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
