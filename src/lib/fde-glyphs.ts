/**
 * Point clouds for the hero's "SDE → FDE" mark: the letters are drawn on an
 * offscreen canvas in the page's display face, then sampled into extruded 3D
 * solids (front face, outline, back face and side walls, each with a normal).
 *
 * Parts (the `grp` value of every point):
 *   0  "DE"            ink
 *   1  "S"             ink, fades to grey once struck through
 *   2  strike line     red, drawn left to right
 *   3  "F"             red, tilted, drops in above the S
 *
 * Coordinates are normalised so the whole mark is 2 units wide, centred on
 * the origin, with +y up and +z away from the viewer.
 */

export type Glyphs = {
  pts: Float32Array; // xyz per point
  nrm: Float32Array; // xyz per point
  grp: Float32Array; // part id per point
  ord: Float32Array; // 0..1 left-to-right position inside its part
  height: number; // total height of the mark, in the same units
};

const CW = 1100;
const CH = 640;
const DEPTH = 0.15;

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Mask = { inside: number[]; edge: number[]; enx: number[]; eny: number[]; minX: number; maxX: number };

function readMask(ctx: CanvasRenderingContext2D): Mask {
  const { data } = ctx.getImageData(0, 0, CW, CH);
  const a = (x: number, y: number) => (x < 0 || y < 0 || x >= CW || y >= CH ? 0 : data[(y * CW + x) * 4 + 3]);
  const m: Mask = { inside: [], edge: [], enx: [], eny: [], minX: CW, maxX: 0 };
  for (let y = 1; y < CH - 1; y++) {
    for (let x = 1; x < CW - 1; x++) {
      if (a(x, y) < 128) continue;
      m.inside.push(y * CW + x);
      if (x < m.minX) m.minX = x;
      if (x > m.maxX) m.maxX = x;
      if (a(x + 1, y) < 128 || a(x - 1, y) < 128 || a(x, y + 1) < 128 || a(x, y - 1) < 128) {
        // Outward normal from the alpha gradient (canvas y points down).
        const gx = a(x + 1, y) - a(x - 1, y) + (a(x + 1, y + 1) - a(x - 1, y + 1) + a(x + 1, y - 1) - a(x - 1, y - 1)) * 0.5;
        const gy = a(x, y + 1) - a(x, y - 1) + (a(x + 1, y + 1) - a(x + 1, y - 1) + a(x - 1, y + 1) - a(x - 1, y - 1)) * 0.5;
        const l = Math.hypot(gx, gy) || 1;
        m.edge.push(y * CW + x);
        m.enx.push(-gx / l);
        m.eny.push(gy / l);
      }
    }
  }
  return m;
}

export function buildFdeGlyphs(family: string, n: number, seed = 7): Glyphs {
  const rnd = mulberry32(seed);
  const layer = () => {
    const c = document.createElement("canvas");
    c.width = CW;
    c.height = CH;
    const x = c.getContext("2d", { willReadFrequently: true })!;
    x.fillStyle = "#000";
    x.textBaseline = "alphabetic";
    return x;
  };

  /* ---- layout, in canvas px ---- */
  const size = 300;
  const m = layer();
  m.font = `600 ${size}px ${family}`;
  const sM = m.measureText("S");
  const sW = sM.width;
  const cap = sM.actualBoundingBoxAscent;
  const dW = m.measureText("D").width;
  const base = 560;
  const sx = 300;
  const track = -size * 0.02;

  const sL = layer();
  sL.font = m.font;
  sL.fillText("S", sx, base);

  const deL = layer();
  deL.font = m.font;
  deL.fillText("D", sx + sW + track + size * 0.03, base);
  deL.fillText("E", sx + sW + dW + track * 2 + size * 0.03, base);

  const stL = layer();
  const stH = size * 0.055;
  const stY = base - cap * 0.5;
  stL.beginPath();
  stL.roundRect(sx - sW * 0.1, stY - stH / 2, sW * 1.2, stH, stH / 2);
  stL.fill();

  const fL = layer();
  fL.font = m.font;
  const fW = fL.measureText("F").width;
  fL.translate(sx + sW * 0.5 - sW * 0.56, base - cap * 0.5 - cap * 0.86);
  fL.rotate(-0.12);
  fL.fillText("F", -fW / 2, cap / 2);

  const masks = [readMask(deL), readMask(sL), readMask(stL), readMask(fL)];

  /* ---- normalise: whole mark 2 units wide, centred ---- */
  let minX = CW;
  let maxX = 0;
  let minY = CH;
  let maxY = 0;
  for (const mk of masks) {
    for (const i of mk.inside) {
      const x = i % CW;
      const y = (i / CW) | 0;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  const k = 2 / (maxX - minX);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const toX = (x: number) => (x - cx) * k;
  const toY = (y: number) => -(y - cy) * k;

  /* ---- share points by area plus side-wall area ---- */
  const weight = masks.map((mk) => mk.inside.length + mk.edge.length * (DEPTH / k) * 0.9);
  const total = weight.reduce((s, v) => s + v, 0);
  const counts = weight.map((w) => Math.round((n * w) / total));
  counts[0] += n - counts.reduce((s, v) => s + v, 0);

  const pts = new Float32Array(n * 3);
  const nrm = new Float32Array(n * 3);
  const grp = new Float32Array(n);
  const ord = new Float32Array(n);
  const half = DEPTH / 2;
  let p = 0;

  masks.forEach((mk, g) => {
    const span = Math.max(mk.maxX - mk.minX, 1);
    for (let c = 0; c < counts[g]; c++, p++) {
      const r = rnd();
      let x: number;
      let y: number;
      let z: number;
      let nx = 0;
      let ny = 0;
      let nz: number;
      if (r < 0.36 || r >= 0.86) {
        // front face (most points) or back face
        const i = mk.inside[(rnd() * mk.inside.length) | 0];
        x = i % CW;
        y = (i / CW) | 0;
        const back = r >= 0.86;
        z = back ? half : -half;
        nz = back ? 1 : -1;
      } else {
        const j = (rnd() * mk.edge.length) | 0;
        const i = mk.edge[j];
        x = i % CW;
        y = (i / CW) | 0;
        nx = mk.enx[j];
        ny = mk.eny[j];
        if (r < 0.5) {
          // crisp outline on the front face
          z = -half;
          nz = -0.8;
        } else {
          // side walls
          z = (rnd() * 2 - 1) * half;
          nz = 0;
        }
      }
      x += rnd() - 0.5;
      y += rnd() - 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      pts[p * 3] = toX(x);
      pts[p * 3 + 1] = toY(y);
      pts[p * 3 + 2] = z;
      nrm[p * 3] = nx / nl;
      nrm[p * 3 + 1] = ny / nl;
      nrm[p * 3 + 2] = nz / nl;
      grp[p] = g;
      ord[p] = (x - mk.minX) / span;
    }
  });

  return { pts, nrm, grp, ord, height: (maxY - minY) * k };
}
