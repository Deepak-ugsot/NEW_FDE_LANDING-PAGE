/*
 * Particle "scenes" for the dark display in the "What ₹99 unlocks" section:
 * one recognisable 3D object per row (a laptop, a notebook and pen, a code
 * window with building blocks, platform layers, people, a briefcase, a
 * graduation cap and diploma).
 *
 * Objects are built from solid primitives (boxes, spheres, domes, cylinders,
 * tori, tubes, prisms) whose surfaces are sampled into points WITH normals, so
 * the renderer can light them. Edges get extra points so shapes read crisply.
 * Every scene has the same number of points, so the canvas can morph point i
 * of one scene into point i of the next. Units are about -1..1, y up, and the
 * camera looks down +z (negative z is toward the viewer).
 */

export type V3 = [number, number, number];
export type SceneKey = "video" | "notes" | "projects" | "platform" | "community" | "jobs" | "certificate";

/** 0 = lit white, 1 = accent red, 2 = dim fill / dust, 3 = unlit glow line. */
export type Kind = 0 | 1 | 2 | 3;

export type Scene = {
  pts: Float32Array; // n * 3
  nrm: Float32Array; // n * 3
  kind: Uint8Array; // n
  labels: { text: string; at: V3 }[];
};

type Rnd = () => number;
type Sample = { p: V3; n: V3 };
type Sampler = (r: Rnd) => Sample;
type Part = { w: number; kind?: Kind; s: Sampler };

/* ---------- math ---------- */

function mulberry32(seed: number): Rnd {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const nrm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const lerp3 = (a: V3, b: V3, t: number): V3 => add(a, mul(sub(b, a), t));
const g = (r: Rnd) => r() + r() + r() - 1.5; // ~normal, sd ~0.5
const pm = (r: Rnd) => (r() < 0.5 ? -1 : 1);

/** Rotation: about X, then Y, then Z (radians). */
function rot(rx = 0, ry = 0, rz = 0) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
  return (a: V3): V3 => {
    const [x, y0, z0] = a;
    const y = y0 * cx - z0 * sx;
    let z = y0 * sx + z0 * cx;
    const x1 = x * cy + z * sy;
    z = -x * sy + z * cy;
    return [x1 * cz - y * sz, x1 * sz + y * cz, z];
  };
}

type Frame = { p: (a: V3) => V3; n: (a: V3) => V3 };
const ID: Frame = { p: (a) => a, n: (a) => a };

/** A local frame: rotate, then move to `t`, then apply the parent frame. */
function frame(t: V3 = [0, 0, 0], r: V3 = [0, 0, 0], parent: Frame = ID): Frame {
  const R = rot(...r);
  return { p: (a) => parent.p(add(R(a), t)), n: (a) => parent.n(R(a)) };
}

const inF =
  (f: Frame, s: Sampler): Sampler =>
  (r) => {
    const q = s(r);
    return { p: f.p(q.p), n: nrm(f.n(q.n)) };
  };

/* ---------- primitives (local, centred at the origin) ---------- */

/** Solid box; `edge` share of points goes on its 12 edges. */
const box =
  (w: number, h: number, d: number, edge = 0.4): Sampler =>
  (r) => {
    const [a, b, c] = [w / 2, h / 2, d / 2];
    if (r() < edge) {
      let e = r() * (w + h + d);
      const s1 = pm(r);
      const s2 = pm(r);
      if (e < w) return { p: [(r() * 2 - 1) * a, s1 * b, s2 * c], n: nrm([0, s1, s2]) };
      e -= w;
      if (e < h) return { p: [s1 * a, (r() * 2 - 1) * b, s2 * c], n: nrm([s1, 0, s2]) };
      return { p: [s1 * a, s2 * b, (r() * 2 - 1) * c], n: nrm([s1, s2, 0]) };
    }
    const ax = h * d;
    const ay = w * d;
    const az = w * h;
    const f = r() * (ax + ay + az);
    const s = pm(r);
    const u = r() * 2 - 1;
    const v = r() * 2 - 1;
    if (f < ax) return { p: [s * a, u * b, v * c], n: [s, 0, 0] };
    if (f < ax + ay) return { p: [u * a, s * b, v * c], n: [0, s, 0] };
    return { p: [u * a, v * b, s * c], n: [0, 0, s] };
  };

/** Sphere surface (with a little inner volume). */
const sphere =
  (rad: number, shell = 0.9): Sampler =>
  (r) => {
    const u = r() * 2 - 1;
    const t = r() * TAU;
    const s = Math.sqrt(1 - u * u);
    const d: V3 = [s * Math.cos(t), u, s * Math.sin(t)];
    const k = rad * (r() < shell ? 1 : Math.cbrt(r()));
    return { p: mul(d, k), n: d };
  };

/** Half ellipsoid, upper (dir 1) or lower (dir -1), with its rim. */
const dome =
  (sx: number, sy: number, sz: number, dir = 1, rim = 0.15): Sampler =>
  (r) => {
    const t = r() * TAU;
    if (r() < rim) return { p: [sx * Math.cos(t), 0, sz * Math.sin(t)], n: nrm([Math.cos(t), -dir * 0.6, Math.sin(t)]) };
    const y = r();
    const s = Math.sqrt(1 - y * y);
    const p: V3 = [sx * s * Math.cos(t), dir * sy * y, sz * s * Math.sin(t)];
    return { p, n: nrm([p[0] / (sx * sx), p[1] / (sy * sy), p[2] / (sz * sz)]) };
  };

/** Cylinder along y, with caps and rims. */
const cyl =
  (rad: number, h: number, rim = 0.25): Sampler =>
  (r) => {
    const t = r() * TAU;
    const c = Math.cos(t);
    const s = Math.sin(t);
    if (r() < rim) {
      const e = pm(r);
      return { p: [rad * c, (e * h) / 2, rad * s], n: nrm([c, e, s]) };
    }
    if (r() < h / (h + rad)) return { p: [rad * c, (r() - 0.5) * h, rad * s], n: [c, 0, s] };
    const e = pm(r);
    const k = rad * Math.sqrt(r());
    return { p: [k * c, (e * h) / 2, k * s], n: [0, e, 0] };
  };

/** Cone side along y from radius r0 at y=0 to r1 at y=h. */
const cone =
  (r0: number, r1: number, h: number): Sampler =>
  (r) => {
    const t = r() * TAU;
    const v = r();
    const k = r0 + (r1 - r0) * v;
    return { p: [k * Math.cos(t), v * h, k * Math.sin(t)], n: nrm([Math.cos(t), (r0 - r1) / h, Math.sin(t)]) };
  };

/** Torus in the XY plane; arc in turns from the top, clockwise. */
const torus =
  (R: number, rr: number, from = 0, to = 1): Sampler =>
  (r) => {
    const a = (from + (to - from) * r()) * TAU;
    const v = r() * TAU;
    const d: V3 = [Math.sin(a), Math.cos(a), 0];
    const n = add(mul(d, Math.cos(v)), [0, 0, Math.sin(v)]);
    return { p: add(mul(d, R), mul(n, rr)), n };
  };

/** Tube along a polyline. */
function tube(pts: V3[], rr: number, closed = false): Sampler {
  const segs: { a: V3; b: V3; end: number }[] = [];
  const count = closed ? pts.length : pts.length - 1;
  let total = 0;
  for (let i = 0; i < count; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    total += Math.hypot(...sub(b, a));
    segs.push({ a, b, end: total });
  }
  return (r) => {
    const d = r() * total;
    const s = segs.find((x) => x.end >= d) ?? segs[segs.length - 1];
    const t = nrm(sub(s.b, s.a));
    const b1 = nrm(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
    const b2 = cross(t, b1);
    const v = r() * TAU;
    const off = add(mul(b1, Math.cos(v)), mul(b2, Math.sin(v)));
    return { p: add(lerp3(s.a, s.b, r()), mul(off, rr)), n: off };
  };
}

/** Quadratic bezier as a polyline. */
const curve = (a: V3, c: V3, b: V3, steps = 18): V3[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return add(add(mul(a, (1 - t) * (1 - t)), mul(c, 2 * (1 - t) * t)), mul(b, t * t));
  });

/** Flat rectangle facing the camera (XY), `edge` share on its outline. */
const plane =
  (w: number, h: number, edge = 0.3): Sampler =>
  (r) => {
    const [a, b] = [w / 2, h / 2];
    if (r() < edge) {
      if (r() < w / (w + h)) return { p: [(r() * 2 - 1) * a, pm(r) * b, 0], n: [0, 0, -1] };
      return { p: [pm(r) * a, (r() * 2 - 1) * b, 0], n: [0, 0, -1] };
    }
    return { p: [(r() * 2 - 1) * a, (r() * 2 - 1) * b, 0], n: [0, 0, -1] };
  };

/** The same, lying flat (XZ), facing up. */
const tile = (w: number, d: number, edge = 0.3): Sampler => inF(frame([0, 0, 0], [Math.PI / 2, 0, 0]), plane(w, d, edge));

/** Convex polygon (XY) extruded to `depth`, front outline emphasised. */
function prism(poly: [number, number][], depth: number, edge = 0.35): Sampler {
  const tris: { a: [number, number]; b: [number, number]; c: [number, number]; end: number }[] = [];
  let area = 0;
  for (let i = 1; i < poly.length - 1; i++) {
    const [a, b, c] = [poly[0], poly[i], poly[i + 1]];
    area += Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
    tris.push({ a, b, c, end: area });
  }
  const outline = tube(
    poly.map(([x, y]) => [x, y, -depth / 2] as V3),
    0.004,
    true,
  );
  return (r) => {
    if (r() < edge) {
      const q = outline(r);
      return { p: q.p, n: nrm([q.n[0], q.n[1], -0.8]) };
    }
    if (r() < 0.2) {
      // sides
      const i = Math.floor(r() * poly.length);
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const t = r();
      const n = nrm([b[1] - a[1], -(b[0] - a[0]), 0]);
      return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (r() - 0.5) * depth], n };
    }
    const d = r() * area;
    const tr = tris.find((x) => x.end >= d) ?? tris[tris.length - 1];
    let u = r();
    let v = r();
    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }
    const x = tr.a[0] + (tr.b[0] - tr.a[0]) * u + (tr.c[0] - tr.a[0]) * v;
    const y = tr.a[1] + (tr.b[1] - tr.a[1]) * u + (tr.c[1] - tr.a[1]) * v;
    const front = r() < 0.85;
    return { p: [x, y, front ? -depth / 2 : depth / 2], n: [0, 0, front ? -1 : 1] };
  };
}

/** Loose ambient dust. */
const dust: Sampler = (r) => ({
  p: [g(r) * 3.4, g(r) * 2.3, g(r) * 2.2],
  n: nrm([r() - 0.5, r() - 0.5, -0.6]),
});

const at = (f: Frame, p: V3) => f.p(p);

/* ---------- scenes ---------- */

type Def = { parts: Part[]; labels: Scene["labels"] };

function laptop(): Def {
  const world = frame([0, 0.12, 0], [0, -0.42, 0]);
  const base = frame([0, -0.58, -0.3], [0, 0, 0], world);
  const tilt = 0.24;
  const lid = frame(add([0, -0.545, 0.2], rot(tilt)([0, 0.56, 0])), [tilt, 0, 0], world);
  const screen = frame([0, 0.02, -0.032], [0, 0, 0], lid);

  const keys: Sampler = (r) => {
    const col = Math.floor(r() * 13);
    const row = Math.floor(r() * 4);
    const cx = -0.69 + col * 0.115;
    const cz = 0.07 + row * 0.105;
    const k = 0.045;
    const onEdge = r() < 0.75;
    const u = r() * 2 - 1;
    const p: V3 = onEdge
      ? r() < 0.5
        ? [cx + u * k, 0.04, cz + pm(r) * k]
        : [cx + pm(r) * k, 0.04, cz + u * k]
      : [cx + u * k, 0.04, cz + (r() * 2 - 1) * k];
    return { p, n: [0, 1, 0] };
  };
  const bar = 0.38;
  const x0 = -0.66;
  return {
    parts: [
      { w: 3.2, s: inF(base, box(1.7, 0.07, 1.0, 0.5)) },
      { w: 3.4, s: inF(lid, box(1.7, 1.12, 0.05, 0.5)) },
      { w: 1.3, s: inF(screen, plane(1.52, 0.94, 1)) },
      { w: 1.8, kind: 2, s: inF(screen, plane(1.52, 0.94, 0)) },
      { w: 2.4, kind: 1, s: inF(frame([0.02, 0.06, -0.035], [0, 0, 0], screen), prism([[-0.1, -0.135], [0.15, 0], [-0.1, 0.135]], 0.04)) },
      { w: 0.5, kind: 1, s: inF(screen, tube([[x0, -0.33, -0.01], [x0 + 1.32 * bar, -0.33, -0.01]], 0.011)) },
      { w: 0.6, kind: 3, s: inF(screen, tube([[x0 + 1.32 * bar, -0.33, -0.01], [-x0, -0.33, -0.01]], 0.006)) },
      { w: 0.25, kind: 1, s: inF(frame([x0 + 1.32 * bar, -0.33, -0.02], [0, 0, 0], screen), sphere(0.03)) },
      { w: 2.6, s: inF(base, keys) },
      { w: 0.6, s: inF(frame([0, 0.04, -0.28], [0, 0, 0], base), tile(0.62, 0.28, 0.8)) },
      { w: 1.1, kind: 2, s: dust },
    ],
    labels: [
      { text: "Free on YouTube", at: at(screen, [0.17, 0.06, -0.05]) },
      { text: "Lesson 01 · 18:42", at: at(screen, [x0 + 1.32 * bar, -0.33, -0.02]) },
    ],
  };
}

function notebook(): Def {
  const world = frame([0, 0.02, 0], [0.62, -0.3, 0.06]);
  const W = 0.92;
  const H = 1.28;
  const A = 0.14;
  const z = (u: number) => -A * Math.sin(Math.PI * u);
  const dz = (u: number) => (-A * Math.PI * Math.cos(Math.PI * u)) / W;
  const onPage = (s: number, u: number, y: number, lift = 0): Sample => ({
    p: [s * W * u, y, z(u) - lift],
    n: nrm([s * dz(u), 0, -1]),
  });

  const page =
    (fill: boolean): Sampler =>
    (r) => {
      const s = pm(r);
      if (fill) return onPage(s, r(), (r() - 0.5) * H);
      // outline: top, bottom, outer edge
      const e = r() * (2 * W + H);
      if (e < 2 * W) return onPage(s, r(), pm(r) * (H / 2));
      return onPage(s, 1, (r() - 0.5) * H);
    };
  const stack: Sampler = (r) => {
    const s = pm(r);
    return { p: [s * W, (r() - 0.5) * H, r() * 0.06], n: [s, 0, 0] };
  };
  const lens = [0.62, 0.78, 0.7, 0.74, 0.55, 0.76, 0.68, 0.42, 0.6];
  const lineY = (i: number) => H / 2 - 0.2 - i * 0.11;
  const text: Sampler = (r) => {
    const s = pm(r);
    const i = Math.floor(r() * lens.length);
    const u = 0.12 + r() * lens[i] * 0.85;
    const thick = i === 0 ? 0.016 : 0.006;
    return onPage(s, u, lineY(i) + g(r) * thick, 0.006);
  };
  const mark: Sampler = (r) => onPage(1, 0.1 + r() * 0.62, lineY(4) + (r() - 0.5) * 0.055, 0.008);
  const pen = frame([W * 0.52, -0.12, -0.24], [0.1, 0, -0.72], world);
  return {
    parts: [
      { w: 3.2, kind: 2, s: inF(world, page(true)) },
      { w: 2, s: inF(world, page(false)) },
      { w: 0.8, s: inF(world, stack) },
      { w: 1.2, s: inF(frame([0, 0, 0.09], [0, 0, 0], world), box(2 * W + 0.08, H + 0.08, 0.03, 0.7)) },
      { w: 0.5, s: inF(world, tube([[0, -H / 2, 0], [0, H / 2, 0]], 0.008)) },
      { w: 3, s: inF(world, text) },
      { w: 1.1, kind: 1, s: inF(world, mark) },
      { w: 1.1, s: inF(pen, cyl(0.032, 0.86)) },
      { w: 0.3, kind: 1, s: inF(frame([0, -0.43, 0], [Math.PI, 0, 0], pen), cone(0.032, 0, 0.12)) },
      { w: 0.25, kind: 1, s: inF(frame([0.035, 0.22, 0], [0, 0, 0], pen), box(0.012, 0.3, 0.02, 0.5)) },
      { w: 1, kind: 2, s: dust },
    ],
    labels: [
      { text: "Module 04 notes", at: at(world, [-W * 0.88, lineY(0), z(0.88)]) },
      { text: "Key idea, highlighted", at: at(world, [W * 0.72, lineY(4), z(0.72) - 0.01]) },
    ],
  };
}

function codeAndBlocks(): Def {
  const win = frame([-0.24, 0.2, 0.2], [0.05, 0.32, 0]);
  const front = frame([0, 0, -0.03], [0, 0, 0], win);
  const code: [number, number, number[]][] = [
    // indent, length, red token span [start, end] in line units
    [0, 0.62, [0, 0.12]],
    [0.12, 0.74, []],
    [0.12, 0.52, [0.2, 0.36]],
    [0.24, 0.6, []],
    [0.12, 0.4, [0, 0.16]],
    [0, 0.5, []],
  ];
  const codeLine = (red: boolean): Sampler => {
    const segs: { y: number; a: number; b: number }[] = [];
    code.forEach(([ind, len, tok], i) => {
      const y = 0.24 - i * 0.105;
      const x0 = -0.6 + ind;
      if (red) {
        if (tok.length) segs.push({ y, a: x0 + tok[0], b: x0 + tok[1] });
      } else if (tok.length) {
        if (tok[0] > 0) segs.push({ y, a: x0, b: x0 + tok[0] - 0.03 });
        segs.push({ y, a: x0 + tok[1] + 0.03, b: x0 + len });
      } else segs.push({ y, a: x0, b: x0 + len });
    });
    const total = segs.reduce((s, x) => s + (x.b - x.a), 0);
    return (r) => {
      let d = r() * total;
      const s = segs.find((x) => (d -= x.b - x.a) <= 0) ?? segs[0];
      return { p: [s.a + r() * (s.b - s.a), s.y + g(r) * 0.012, 0], n: [0, 0, -1] };
    };
  };
  const blocks = frame([0.62, -0.62, -0.42], [0, -0.55, 0]);
  const cubes: V3[] = [
    [-0.23, 0, 0],
    [0, 0, 0],
    [0.23, 0, 0],
    [-0.115, 0.23, 0],
    [0.115, 0.23, 0],
  ];
  return {
    parts: [
      { w: 3, s: inF(win, box(1.46, 1.02, 0.04, 0.55)) },
      { w: 1.2, kind: 2, s: inF(front, plane(1.4, 0.96, 0)) },
      { w: 0.35, s: inF(front, tube([[-0.73, 0.36, 0], [0.73, 0.36, 0]], 0.005)) },
      ...[0, 1, 2].map((i) => ({ w: 0.12, kind: (i === 0 ? 1 : 0) as Kind, s: inF(frame([-0.64 + i * 0.07, 0.43, -0.01], [0, 0, 0], front), sphere(0.022)) })),
      { w: 2.6, s: inF(front, codeLine(false)) },
      { w: 0.9, kind: 1, s: inF(front, codeLine(true)) },
      ...cubes.map((c) => ({ w: 0.95, s: inF(frame(c, [0, 0, 0], blocks), box(0.21, 0.21, 0.21, 0.6)) })),
      { w: 1.1, kind: 1 as Kind, s: inF(frame([0, 0.56, 0], [0.2, 0.3, 0.15], blocks), box(0.21, 0.21, 0.21, 0.6)) },
      { w: 0.25, kind: 3 as Kind, s: inF(blocks, tube([[0, 0.44, 0], [0, 0.36, 0]], 0.004)) },
      { w: 1, kind: 2, s: dust },
    ],
    labels: [
      { text: "support_agent.py", at: at(front, [-0.48, 0.43, 0]) },
      { text: "12 / 12 tests pass", at: at(blocks, [0.12, 0.62, 0]) },
    ],
  };
}

function platformLayers(): Def {
  const world = frame([0, -0.02, 0], [-0.42, 0.72, 0]);
  const ys = [-0.56, -0.08, 0.4];
  const slab = (i: number) => frame([0, ys[i], 0], [0, 0, 0], world);
  const top = (i: number) => frame([0, ys[i] + 0.03, 0], [0, 0, 0], world);
  const thumbs: Sampler = (r) => {
    const c = Math.floor(r() * 3);
    const rr = Math.floor(r() * 2);
    const q = tile(0.34, 0.24, 0.85)(r);
    return { p: add(q.p, [-0.42 + c * 0.42, 0, -0.16 + rr * 0.34]), n: q.n };
  };
  const notesLines: Sampler = (r) => {
    const i = Math.floor(r() * 6);
    const len = [0.9, 1.05, 0.7, 0.95, 0.6, 0.85][i];
    return { p: [-0.55 + r() * len, 0, -0.3 + i * 0.12 + g(r) * 0.01], n: [0, 1, 0] };
  };
  const posts: Sampler = (r) => {
    const x = pm(r) * 0.65;
    const zz = pm(r) * 0.45;
    const t = Math.floor(r() * 16) / 16 + r() * 0.03;
    return { p: [x, ys[0] + (ys[2] - ys[0]) * t, zz], n: nrm([x, 0, zz]) };
  };
  const ring = frame([0.36, ys[2] + 0.04, 0.05], [Math.PI / 2, 0, 0], world);
  return {
    parts: [
      ...[0, 1, 2].map((i) => ({ w: 2.2, s: inF(slab(i), box(1.3, 0.045, 0.9, 0.6)) })),
      { w: 1.3, s: inF(top(0), thumbs) },
      { w: 1.1, s: inF(top(1), notesLines) },
      { w: 0.5, s: inF(frame([-0.3, 0, 0.18], [0, 0, 0], top(2)), tile(0.6, 0.09, 0.9)) },
      { w: 0.6, kind: 1 as Kind, s: inF(frame([-0.3 - 0.6 * 0.18, 0.004, 0.18], [0, 0, 0], top(2)), tile(0.6 * 0.64, 0.07, 0)) },
      { w: 1.1, kind: 1 as Kind, s: inF(ring, torus(0.2, 0.018, 0, 0.64)) },
      { w: 0.5, s: inF(ring, torus(0.2, 0.01, 0.64, 1)) },
      { w: 0.9, kind: 2 as Kind, s: inF(world, posts) },
      { w: 1, kind: 2 as Kind, s: dust },
    ],
    labels: [
      { text: "Lessons", at: at(world, [-0.65, ys[0], -0.45]) },
      { text: "Notes", at: at(world, [-0.65, ys[1], -0.45]) },
      { text: "Progress · 64%", at: at(world, [0.36, ys[2] + 0.06, -0.15]) },
    ],
  };
}

function people(): Def {
  const world = frame([0, 0.02, 0], [0, -0.22, 0]);
  const crowd: { c: V3; s: number; you?: boolean }[] = [
    { c: [-0.78, 0.08, 0.4], s: 0.82 },
    { c: [-0.27, 0.14, 0.5], s: 0.82 },
    { c: [0.27, 0.14, 0.5], s: 0.82 },
    { c: [0.78, 0.08, 0.4], s: 0.82 },
    { c: [-0.52, -0.46, -0.12], s: 1 },
    { c: [0, -0.4, -0.24], s: 1.08, you: true },
    { c: [0.52, -0.46, -0.12], s: 1 },
  ];
  const head = (p: (typeof crowd)[number]): V3 => add(p.c, [0, 0.27 * p.s, 0]);
  const parts: Part[] = [];
  crowd.forEach((p) => {
    const f = frame(p.c, [0, 0, 0], world);
    const kind: Kind = p.you ? 1 : 0;
    parts.push({ w: 0.75 * p.s, kind, s: inF(frame([0, 0.27 * p.s, 0], [0, 0, 0], f), sphere(0.12 * p.s)) });
    parts.push({ w: 1.15 * p.s, kind, s: inF(f, dome(0.25 * p.s, 0.2 * p.s, 0.16 * p.s, 1, 0.2)) });
    parts.push({ w: 0.12 * p.s, kind, s: inF(frame([0, 0.17 * p.s, 0], [0, 0, 0], f), cyl(0.045 * p.s, 0.07 * p.s, 0)) });
  });
  const you = crowd[5];
  crowd.forEach((p, i) => {
    if (i === 5) return;
    const a = head(you);
    const b = head(p);
    const mid = add(mul(add(a, b), 0.5), [0, 0.35, -0.1]);
    parts.push({ w: 0.28, kind: 3, s: inF(world, tube(curve(a, mid, b), 0.003)) });
  });
  const bubble = (anchor: V3, flip = 1): Part[] => {
    const f = frame(add(anchor, [0.2 * flip, 0.3, -0.06]), [0, 0, 0], world);
    return [
      { w: 0.7, s: inF(f, plane(0.42, 0.22, 1)) },
      { w: 0.25, kind: 2, s: inF(f, plane(0.42, 0.22, 0)) },
      { w: 0.12, s: inF(f, tube([[-0.12 * flip, -0.11, 0], [-0.2 * flip, -0.2, 0], [-0.04 * flip, -0.11, 0]], 0.004)) },
      ...[-1, 0, 1].map((k) => ({ w: 0.1, s: inF(frame([k * 0.09, 0, -0.01], [0, 0, 0], f), sphere(0.022)) })),
    ];
  };
  parts.push(...bubble(head(crowd[1]), -1), ...bubble(head(crowd[6]), 1));
  parts.push({ w: 1, kind: 2, s: dust });
  return {
    parts,
    labels: [
      { text: "You", at: at(world, head(you)) },
      { text: "Ask a question", at: at(world, add(head(crowd[1]), [-0.0, 0.42, -0.06])) },
      { text: "Share what you build", at: at(world, add(head(crowd[6]), [0.4, 0.42, -0.06])) },
    ],
  };
}

function briefcase(): Def {
  const world = frame([0, 0, 0], [0.05, 0, 0]);
  const bag = frame([-0.12, -0.22, 0], [0.08, 0.5, 0], world);
  const chart = frame([0.25, 0, 0.75], [0, 0, 0], world);
  const bars = [0.35, 0.55, 0.8, 1.05, 1.35];
  const path: V3[] = [
    [-1.05, -0.62, -0.45],
    [-0.5, -0.18, -0.45],
    [-0.15, -0.32, -0.45],
    [0.42, 0.28, -0.45],
    [0.92, 0.7, -0.45],
  ];
  const last = sub(path[4], path[3]);
  const ang = Math.atan2(last[1], last[0]);
  return {
    parts: [
      { w: 3.8, s: inF(bag, box(1.25, 0.82, 0.34, 0.45)) },
      {
        w: 0.8,
        s: inF(
          bag,
          tube(
            [
              [-0.632, 0.2, -0.177],
              [0.632, 0.2, -0.177],
              [0.632, 0.2, 0.177],
              [-0.632, 0.2, 0.177],
            ],
            0.008,
            true,
          ),
        ),
      },
      { w: 0.8, s: inF(frame([0, 0.42, 0], [0, 0, 0], bag), torus(0.2, 0.035, -0.25, 0.25)) },
      ...[-1, 1].map((k) => ({ w: 0.15, s: inF(frame([k * 0.2, 0.43, 0], [0, 0, 0], bag), box(0.07, 0.04, 0.09, 0.6)) })),
      ...[-1, 1].map((k) => ({ w: 0.35, kind: 1 as Kind, s: inF(frame([k * 0.38, 0.2, -0.185], [0, 0, 0], bag), box(0.1, 0.08, 0.03, 0.5)) })),
      ...bars.map((h, i) => ({
        w: 0.45,
        kind: 2 as Kind,
        s: inF(frame([-0.75 + i * 0.36, -0.7 + h / 2, 0], [0, 0, 0], chart), box(0.16, h, 0.16, 0.7)),
      })),
      { w: 1.3, kind: 1, s: tube(path, 0.022) },
      { w: 0.4, kind: 1, s: inF(frame(path[4], [0, 0, ang]), prism([[0.16, 0], [-0.04, 0.1], [-0.04, -0.1]], 0.05)) },
      { w: 1, kind: 2, s: dust },
    ],
    labels: [
      { text: "FDE roles", at: add(path[4], [0.05, 0.05, 0]) },
      { text: "AI Solutions roles", at: at(bag, [0, 0.62, 0]) },
    ],
  };
}

function gradCap(): Def {
  const cap = frame([0.08, 0.2, 0.15], [-0.22, 0, 0.1]);
  const board = frame([0, 0.06, 0], [0, Math.PI / 4, 0], cap);
  const corner: V3 = [0.87, 0.07, 0];
  const end: V3 = [0.89, -0.42, -0.02];
  const fringe: Sampler = (r) => {
    const a = r() * TAU;
    const t = r();
    const k = 0.075 * Math.sqrt(t);
    return { p: add(end, [Math.cos(a) * k, -0.3 * t, Math.sin(a) * k]), n: nrm([Math.cos(a), 0, Math.sin(a)]) };
  };
  const dip = frame([-0.08, -0.66, -0.42], [0, 0.18, Math.PI / 2 - 0.1]);
  return {
    parts: [
      { w: 3.6, s: inF(board, box(1.25, 0.045, 1.25, 0.55)) },
      { w: 2.4, s: inF(cap, dome(0.46, 0.36, 0.46, -1, 0.2)) },
      { w: 0.2, s: inF(frame([0, 0.1, 0], [0, 0, 0], cap), sphere(0.045)) },
      { w: 0.6, kind: 1, s: inF(cap, tube([[0, 0.1, 0], corner, end], 0.012)) },
      { w: 0.9, kind: 1, s: inF(cap, fringe) },
      { w: 2, s: inF(dip, cyl(0.1, 1.2, 0.35)) },
      { w: 0.55, kind: 1, s: inF(frame([0, 0, 0], [Math.PI / 2, 0, 0], dip), torus(0.105, 0.02)) },
      {
        w: 0.3,
        kind: 1,
        s: inF(
          dip,
          tube(
            [
              [0.1, 0.02, 0],
              [0.26, 0.12, -0.04],
            ],
            0.012,
          ),
        ),
      },
      {
        w: 0.3,
        kind: 1,
        s: inF(
          dip,
          tube(
            [
              [0.1, -0.02, 0],
              [0.26, -0.14, -0.04],
            ],
            0.012,
          ),
        ),
      },
      { w: 1, kind: 2, s: dust },
    ],
    labels: [
      { text: "Certificate of completion", at: at(dip, [0.12, 0, -0.1]) },
      { text: "Add it to LinkedIn", at: at(cap, end) },
    ],
  };
}

const defs: Record<SceneKey, () => Def> = {
  video: laptop,
  notes: notebook,
  projects: codeAndBlocks,
  platform: platformLayers,
  community: people,
  jobs: briefcase,
  certificate: gradCap,
};

export function buildScene(key: SceneKey, n: number, seed = 11): Scene {
  const { parts, labels } = defs[key]();
  const r = mulberry32(seed * 977 + key.length * 131 + key.charCodeAt(0) * 7);
  const total = parts.reduce((s, p) => s + p.w, 0);
  const pts = new Float32Array(n * 3);
  const nr = new Float32Array(n * 3);
  const kind = new Uint8Array(n);

  const counts = parts.map((p) => Math.floor((p.w / total) * n));
  counts[0] += n - counts.reduce((s, c) => s + c, 0);

  // Shuffled slots, so morphs swirl instead of sliding in blocks.
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  let k = 0;
  parts.forEach((part, pi) => {
    for (let c = 0; c < counts[pi]; c++, k++) {
      const slot = order[k] * 3;
      const q = part.s(r);
      pts[slot] = q.p[0];
      pts[slot + 1] = q.p[1];
      pts[slot + 2] = q.p[2];
      nr[slot] = q.n[0];
      nr[slot + 1] = q.n[1];
      nr[slot + 2] = q.n[2];
      kind[order[k]] = part.kind ?? 0;
    }
  });
  return { pts, nrm: nr, kind, labels };
}
