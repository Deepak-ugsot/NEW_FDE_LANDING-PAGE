import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
} as const;

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/** Two arrows that swap places on hover of the parent link or button. */
export function ArrowSwap() {
  return (
    <span className="arr-swap" aria-hidden="true">
      <ArrowRight />
      <ArrowRight />
    </span>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={2} {...props}>
      <path d="M12 3v12M7 10l5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 2.5l2.94 6.1 6.56.9-4.8 4.62 1.18 6.58L12 17.5l-5.88 3.2 1.18-6.58L2.5 9.5l6.56-.9z" />
    </svg>
  );
}

/** Half a laurel wreath. Mirror it with `-scale-x-100` for the other side. */
export function Laurel(props: IconProps) {
  // Leaves are placed along a gentle arc from the bottom to the top.
  const leaves = Array.from({ length: 6 }, (_, i) => {
    const t = i / 5;
    const y = 52 - t * 44;
    const x = 14 - Math.sin(t * Math.PI) * 6 + t * 2;
    return { x, y, r: -35 + t * 25 };
  });

  return (
    <svg viewBox="0 0 28 60" aria-hidden="true" fill="currentColor" {...props}>
      <path
        d="M18 58C10 50 7 36 10 20 11.5 13 14 8 17 4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      {leaves.map(({ x, y, r }, i) => (
        <g key={i}>
          <ellipse cx={x - 4.5} cy={y} rx={4.6} ry={1.9} transform={`rotate(${r} ${x - 4.5} ${y})`} />
          <ellipse
            cx={x + 4}
            cy={y - 3}
            rx={4.2}
            ry={1.7}
            transform={`rotate(${-r - 90} ${x + 4} ${y - 3})`}
          />
        </g>
      ))}
    </svg>
  );
}
