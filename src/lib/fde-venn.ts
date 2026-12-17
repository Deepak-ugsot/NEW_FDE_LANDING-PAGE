/**
 * Point cloud for the hero's second scene: a three-circle Venn diagram
 * (Platform Engineer, Software Engineer, Solutions Architect) whose shared
 * centre is the Forward Deployed Engineer.
 *
 * Kinds (shared with HeroParticles' shader):
 *   0  ink       circle outlines
 *   2  red       the centre where all three overlap
 *   3  faint ink circle fills; where circles overlap they read darker
 *
 * Units: circle radius R = 0.5, diagram centred on the origin, +y up,
 * +z away from the viewer. Each circle sits on its own depth layer so the
 * diagram has a little parallax when it turns.
 */

export type Venn = {
  pts: Float32Array;
  nrm: Float32Array;
  kind: Float32Array;
  width: number;
  height: number;
  labels: { text: string[]; at: [number, number, number]; centre?: boolean }[];
};

const R = 0.5;
// Circle centres, as in the reference: one on top, two below, overlapping.
const C: [number, number, number][] = [
  [0, 0.45 * R, 0.07],
  [-0.51 * R, -0.45 * R, -0.04],
  [0.51 * R, -0.45 * R, 0],
];

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const inside = (x: number, y: number, c: [number, number, number]) => (x - c[0]) ** 2 + (y - c[1]) ** 2 <= R * R;
const inAll = (x: number, y: number) => C.every((c) => inside(x, y, c));

export function buildVenn(n: number, seed = 21): Venn {
  const rnd = mulberry32(seed);
  const pts = new Float32Array(n * 3);
  const nrm = new Float32Array(n * 3);
  const kind = new Float32Array(n);

  const put = (i: number, x: number, y: number, z: number, nx: number, ny: number, nz: number, k: number) => {
    const l = Math.hypot(nx, ny, nz) || 1;
    pts.set([x, y, z], i * 3);
    nrm.set([nx / l, ny / l, nz / l], i * 3);
    kind[i] = k;
  };

  for (let i = 0; i < n; i++) {
    const r = rnd();
    if (r < 0.26) {
      // circle outlines: a thin ring with a little depth
      const c = C[(rnd() * 3) | 0];
      const th = rnd() * Math.PI * 2;
      const rr = R + (rnd() - 0.5) * 0.012;
      const [cx, cy] = [Math.cos(th), Math.sin(th)];
      put(i, c[0] + cx * rr, c[1] + cy * rr, c[2] + (rnd() - 0.5) * 0.05, cx, cy, -0.5, 0);
    } else if (r < 0.56) {
      // faint fills
      const c = C[(rnd() * 3) | 0];
      const th = rnd() * Math.PI * 2;
      const rr = Math.sqrt(rnd()) * R;
      put(i, c[0] + Math.cos(th) * rr, c[1] + Math.sin(th) * rr, c[2] + (rnd() - 0.5) * 0.02, 0, 0, -1, 3);
    } else if (r < 0.9) {
      // solid red centre, given real thickness
      let x = 0;
      let y = 0;
      do {
        x = (rnd() - 0.5) * R * 1.1;
        y = (rnd() - 0.5) * R * 1.1 - 0.1 * R;
      } while (!inAll(x, y));
      const back = rnd() < 0.2;
      put(i, x, y, back ? 0.05 : -0.05, 0, 0, back ? 1 : -1, 2);
    } else {
      // crisp red edge: the arcs of each circle that lie inside the other two
      let x = 0;
      let y = 0;
      let c: [number, number, number];
      let th = 0;
      do {
        c = C[(rnd() * 3) | 0];
        th = rnd() * Math.PI * 2;
        x = c[0] + Math.cos(th) * R * 0.999;
        y = c[1] + Math.sin(th) * R * 0.999;
      } while (!inAll(x, y));
      // the edge faces away from the circle it belongs to
      put(i, x, y, (rnd() - 0.5) * 0.1, -Math.cos(th), -Math.sin(th), -0.3, 2);
    }
  }

  return {
    pts,
    nrm,
    kind,
    width: 2 * (0.51 * R + R),
    height: 0.9 * R + 2 * R,
    labels: [
      { text: ["Platform", "Engineer"], at: [0, 0.45 * R + 0.55 * R, 0.07] },
      { text: ["Software", "Engineer"], at: [-0.51 * R - 0.42 * R, -0.45 * R - 0.25 * R, -0.04] },
      { text: ["Solutions", "Architect"], at: [0.51 * R + 0.42 * R, -0.45 * R - 0.25 * R, 0] },
      { text: ["Forward", "Deployed", "Engineer"], at: [0, -0.1 * R, -0.06], centre: true },
    ],
  };
}
