import DisciplineAccordion, { type Discipline } from "@/components/DisciplineAccordion";

/*
 * "One role. Multiple disciplines." Laid out like the "Four ways to work with
 * us" list on pentaclay.com: a centred heading, then numbered rows that open
 * one at a time. Names, lines and the closing statement come from the live
 * course page (#what-is-fde); the phases and modules are from
 * src/lib/curriculum.ts. The illustrations are drawn in code (SVG).
 */

const W = { viewBox: "0 0 420 280", className: "absolute inset-0 size-full", "aria-hidden": true } as const;

function CodeArt() {
  const lines: [number, number, boolean][] = [
    [100, 30, true], [100, 120, false], [116, 90, false], [132, 150, false], [132, 70, true],
    [116, 110, false], [100, 60, true], [116, 140, false],
  ];
  return (
    <svg {...W}>
      <rect className="bx" x="80" y="34" width="260" height="172" rx="4" />
      <path className="sk" d="M80 58h260" />
      <circle className="mu" cx="94" cy="46" r="3" />
      <circle className="mu" cx="104" cy="46" r="3" />
      <circle className="mu" cx="114" cy="46" r="3" />
      <text x="210" y="50" textAnchor="middle" className="sm">api/main.py</text>
      {lines.map(([x, w, ac], i) => (
        <rect key={i} x={x} y={74 + i * 16} width={w} height="6" rx="1" className={ac ? "ac" : "ln"} />
      ))}
      <rect className="bx" x="124" y="222" width="172" height="26" rx="13" />
      <circle className="ac" cx="142" cy="235" r="4" />
      <text x="154" y="239">Deployed to production</text>
    </svg>
  );
}

function AiArt() {
  return (
    <svg {...W}>
      <rect className="bx" x="160" y="28" width="100" height="26" rx="13" />
      <text x="210" y="45" textAnchor="middle">Tools · MCP</text>
      <path className="dl" d="M210 54v34" />
      <rect className="bx" x="26" y="108" width="98" height="44" rx="4" />
      <text x="75" y="134" textAnchor="middle">User query</text>
      <path className="dl" d="M124 130h42" />
      <circle className="dl" cx="210" cy="130" r="50" />
      <circle className="bx acs" cx="210" cy="130" r="38" />
      <text x="210" y="135" textAnchor="middle" className="bd">LLM</text>
      <path className="dl" d="M254 130h42" />
      <rect className="bx acs" x="296" y="108" width="98" height="44" rx="4" />
      <text x="345" y="134" textAnchor="middle">Answer</text>
      <path className="dl" d="M210 180v24" />
      <rect className="bx" x="178" y="218" width="76" height="40" rx="3" />
      <rect className="bx" x="174" y="214" width="76" height="40" rx="3" />
      <rect className="bx" x="170" y="210" width="76" height="40" rx="3" />
      <text x="208" y="234" textAnchor="middle">Context</text>
      <text x="218" y="198" className="sm">retrieve</text>
    </svg>
  );
}

function PlatformArt() {
  const layers = ["App", "Container", "Cloud"];
  const steps = ["Build", "Test", "Deploy"];
  return (
    <svg {...W}>
      {layers.map((l, i) => (
        <g key={l}>
          <rect className={`bx${i === 0 ? " acs" : ""}`} x="36" y={44 + i * 50} width="180" height="38" rx="4" />
          <rect className={i === 0 ? "ac" : "ln"} x="50" y={58 + i * 50} width="10" height="10" rx="2" />
          <text x="70" y={67 + i * 50}>{l}</text>
        </g>
      ))}
      <rect className="bx" x="240" y="44" width="144" height="138" rx="4" />
      <text x="256" y="68" className="sm">Uptime</text>
      <text x="256" y="96" className="xl">99.9%</text>
      <polyline className="spark" points="256,158 274,150 290,154 306,138 322,144 338,128 354,132 368,116" />
      <text x="256" y="174" className="sm">p95 · 240 ms</text>
      {steps.map((s, i) => (
        <g key={s}>
          <rect className="bx" x={36 + i * 124} y="214" width="100" height="26" rx="13" />
          <circle className="ac" cx={54 + i * 124} cy="227" r="4" />
          <text x={66 + i * 124} y="231">{s}</text>
          {i < 2 && <path className="dl" d={`M${136 + i * 124} 227h24`} />}
        </g>
      ))}
    </svg>
  );
}

function ArchitectureArt() {
  return (
    <svg {...W}>
      <rect className="bx" x="160" y="26" width="100" height="36" rx="4" />
      <text x="210" y="48" textAnchor="middle">Client app</text>
      <path className="dl" d="M210 62v30" />
      <rect className="bx" x="140" y="92" width="140" height="38" rx="4" />
      <text x="210" y="115" textAnchor="middle">API gateway</text>
      <path className="dl" d="M210 130v22H90v24M210 152v24M210 152h120v24" />
      <rect className="bx acs" x="40" y="176" width="100" height="38" rx="4" />
      <text x="90" y="199" textAnchor="middle">AI agent</text>
      <rect className="bx" x="160" y="176" width="100" height="38" rx="4" />
      <text x="210" y="199" textAnchor="middle">CRM</text>
      <rect className="bx" x="280" y="176" width="100" height="38" rx="4" />
      <text x="330" y="199" textAnchor="middle">Database</text>
      <rect className="bx acs" x="106" y="232" width="208" height="26" rx="13" />
      <text x="210" y="249" textAnchor="middle" className="act">Constraint: data stays on-prem</text>
    </svg>
  );
}

function DiscoveryArt() {
  const notes: [number, number, number, string, string][] = [
    [36, 46, -3, "Who is", "the user?"],
    [158, 34, 2, "What breaks", "today?"],
    [280, 50, -2, "What is it", "worth?"],
  ];
  return (
    <svg {...W}>
      <path className="dl" d="M88 130 210 196M210 116v80M332 134 210 196" />
      {notes.map(([x, y, r, a, b]) => (
        <g key={a} transform={`rotate(${r} ${x + 52} ${y + 39})`}>
          <rect className="bx" x={x} y={y} width="104" height="78" rx="3" />
          <rect className="ln" x={x + 14} y={y + 14} width="20" height="4" rx="1" />
          <text x={x + 14} y={y + 42}>{a}</text>
          <text x={x + 14} y={y + 58}>{b}</text>
        </g>
      ))}
      <rect className="bx acs" x="126" y="196" width="168" height="48" rx="4" />
      <circle className="ac" cx="150" cy="220" r="8" />
      <path d="m146 220 3 3 5-6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="166" y="225" className="bd">What to build</text>
    </svg>
  );
}

const disciplines: Discipline[] = [
  {
    name: "Software Engineering",
    line: "Build robust applications and production systems.",
    phases: [
      { n: 1, title: "FDE Foundations, Git & Python Engineering" },
      { n: 4, title: "Backend & Enterprise Integration" },
      { n: 5, title: "Frontend & Operational Applications" },
    ],
    skills: ["Python & FastAPI", "Production API Engineering", "Frontend for FDEs", "Git & GitHub"],
    tint: "#eaf0fb",
    art: <CodeArt />,
  },
  {
    name: "AI & Machine Learning",
    line: "Apply models and AI capabilities to practical problems.",
    phases: [
      { n: 2, title: "Applied AI I: LLMs, LangChain & RAG" },
      { n: 3, title: "Applied AI II: Agents, MCP, Data & Engineering Fundamentals" },
    ],
    skills: ["LLM Engineering", "RAG Engineering", "Agent Architecture", "MCP"],
    tint: "#fdece7",
    art: <AiArt />,
  },
  {
    name: "Platform & Infrastructure",
    line: "Make systems reliable, scalable, secure, and usable.",
    phases: [
      { n: 6, title: "Cloud, DevOps & LLMOps" },
      { n: 8, title: "Security, Reliability & Governance" },
    ],
    skills: ["Docker & AWS", "CI/CD", "LLMOps", "SRE & Reliability"],
    tint: "#ecf5ed",
    art: <PlatformArt />,
  },
  {
    name: "Solutions Architecture",
    line: "Design solutions around the constraints of a specific business.",
    phases: [
      { n: 7, title: "System Design at Scale" },
      { n: 4, title: "Backend & Enterprise Integration" },
    ],
    skills: ["System Design", "Distributed Systems", "Enterprise Integration", "AI at Scale"],
    tint: "#fdf5e8",
    art: <ArchitectureArt />,
  },
  {
    name: "Product & Customer Discovery",
    line: "Understand what actually needs to be built — not just what can be built.",
    phases: [{ n: 9, title: "The FDE Craft" }],
    skills: ["Technical Discovery", "Problem Framing", "Scope & SOW", "Business Value & ROI"],
    tint: "#f1eff8",
    art: <DiscoveryArt />,
  },
];

export default function Disciplines() {
  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-title"
      className="px-(--side) py-[clamp(72px,9vw,128px)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto mb-10 max-w-[760px] text-center min-[760px]:mb-14">
          <p className="flex items-center justify-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-ink min-[760px]:text-base">
            <span aria-hidden="true" className="font-semibold text-accent">
              /
            </span>
            What is an FDE?
          </p>
          <h2
            id="disciplines-title"
            className="mt-4 text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink min-[760px]:text-[44px] min-[1100px]:text-[48px]"
          >
            One role. <span className="text-accent">Multiple disciplines.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-relaxed text-body text-pretty min-[760px]:text-[17px]">
            It&apos;s a role that combines the mindset of an engineer with the context of a product builder and the
            proximity of a customer-facing problem solver.
          </p>
        </header>

        <p className="mb-4 text-[12px] font-medium tracking-[0.06em] text-ink/50 uppercase">
          An FDE may work across
        </p>
        <DisciplineAccordion items={disciplines} />

        <p className="mt-10 text-center text-[22px] leading-[1.25] font-semibold tracking-[-0.03em] text-balance text-ink min-[760px]:mt-14 min-[760px]:text-[28px]">
          The FDE&apos;s job isn&apos;t simply to build AI.{" "}
          <span className="text-accent">It&apos;s to make AI work.</span>
        </p>
      </div>
    </section>
  );
}
