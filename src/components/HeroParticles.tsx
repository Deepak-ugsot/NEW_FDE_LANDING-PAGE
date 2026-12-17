"use client";

import { useEffect, useRef } from "react";
import { buildFdeGlyphs } from "@/lib/fde-glyphs";
import { buildVenn } from "@/lib/fde-venn";

/**
 * Hero visual, built from tens of thousands of particles (WebGL, no
 * dependencies). Two scenes play in a loop:
 *
 *   Story (src/lib/fde-glyphs.ts)
 *     1. a loose cloud gathers into a solid, extruded "SDE"
 *     2. a red line draws itself through the S, and the S fades to grey
 *     3. a red "F" drops in above it, tilted, with a small overshoot
 *   Venn (src/lib/fde-venn.ts)
 *     every particle flies into a three-circle diagram: Platform Engineer,
 *     Software Engineer and Solutions Architect, with the Forward Deployed
 *     Engineer as the red centre they share. Labels fade in on a 2D canvas.
 *   Then the diagram dissolves back into the cloud and the story replays.
 *
 * The mark sways slowly in 3D, leans toward the pointer, and particles
 * scatter away from the cursor. Particles are dark on the light hero, so
 * they use normal (premultiplied) blending rather than additive glow.
 *
 * Runs only while on screen, and restarts from the story each time the hero
 * comes back into view. Reduced motion shows the finished story, still.
 * Without WebGL nothing is drawn; the canvas is decorative (the hero carries
 * the same idea as screen-reader text).
 */

const DIST = 3.4; // camera distance
const LIGHT = (() => {
  const v = [-0.5, 0.55, -0.67];
  const l = Math.hypot(...v);
  return v.map((x) => x / l);
})();

// Story timeline, seconds from its start
const T_GATHER = 0.05; // SDE starts to form
const GATHER = { spread: 0.3, dur: 0.75 }; // cloud → SDE
const T_STRIKE = 1.35; // line starts drawing
const T_GREY = 1.7; // S starts to fade
const T_F = 2.05; // F starts falling
// Loop
const STORY_HOLD = 6.2; // story plays, then holds, until this
const VENN_IN = { spread: 0.15, dur: 0.6 };
const VENN_HOLD = 6.8;
const CLOUD_IN = { spread: 0.08, dur: 0.4 };
// The canvas reaches this far past its layout box on each side (fraction of
// the box), and fades out toward its edges, so bursting particles never meet
// a hard rectangular edge.
const BLEED_X = 0.28;
const BLEED_Y = 0.22;
const EDGE_FADE =
  "linear-gradient(to right, transparent, #000 14%, #000 86%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)";

/*
 * Movement modes (aG.x):
 *   0 gather  eases out of a faint cloud, with a swirl
 *   1 draw    appears as it moves (the strike line)
 *   2 drop    appears and lands with an overshoot (the F)
 *   3 morph   eases in and out with an outward burst (to the Venn)
 *   4 melt    as morph, fading to a faint cloud
 * Kinds (aK): 0 ink, 1 the S (ink → grey with uGrey), 2 red, 3 faint ink.
 */
const VS = `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec3 aNF;
attribute vec3 aNT;
attribute vec3 aG;   // mode, duration, start
attribute vec2 aK;   // kind from, kind to
attribute vec3 aR;   // size, phase, twinkle
uniform mat3 uRot;
uniform float uT, uTime, uScale, uDpr, uMotion, uGrey, uKF, uKT;
uniform vec2 uCenter, uRes, uMouse;
uniform vec3 uLight;
varying vec4 vC;

float easeOut(float t) { return 1.0 - pow(1.0 - t, 3.0); }
float easeInOut(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }
float easeBack(float t) { float c = 1.9; return 1.0 + (c + 1.0) * pow(t - 1.0, 3.0) + c * pow(t - 1.0, 2.0); }

vec4 paint(float k) {
  vec3 ink = vec3(0.02, 0.02, 0.03);
  if (k < 0.5) return vec4(ink, 1.0);
  if (k < 1.5) return vec4(mix(ink, vec3(0.42, 0.44, 0.5), uGrey), 1.0 - uGrey * 0.15);
  if (k < 2.5) return vec4(0.9, 0.086, 0.12, 1.2);
  return vec4(ink, 0.2);
}

void main() {
  float m = aG.x;
  float k = clamp((uT - aG.z) / aG.y, 0.0, 1.0);
  float e = m > 1.5 && m < 2.5 ? easeBack(k) : (m > 2.5 ? easeInOut(k) : easeOut(k));
  vec3 sw = vec3(sin(aR.y * 43.0), cos(aR.y * 31.0), sin(aR.y * 57.0));
  float fl = sin(k * 3.14159265) * uMotion;
  vec3 p = mix(aFrom * uKF, aTo * uKT, e);
  if (m < 0.5) p += sw * 0.22 * fl;
  else if (m > 2.5) p += (normalize(p + sw * 0.3 + vec3(1e-3)) * 0.22 + sw * 0.2) * fl;
  p += vec3(sin(uTime * 0.8 + aR.y * 40.0), cos(uTime * 0.7 + aR.y * 25.0), sin(uTime * 0.6 + aR.y * 33.0)) * 0.004 * uMotion;
  vec3 n = normalize(mix(aNF, aNT, clamp(e, 0.0, 1.0)) + vec3(1e-4));

  vec3 r = uRot * p;
  vec3 rn = uRot * n;
  float persp = ${DIST.toFixed(1)} / (${DIST.toFixed(1)} + r.z);
  vec2 s = uCenter + vec2(r.x, -r.y) * uScale * persp;

  vec2 d = s - uMouse;
  float dl = length(d);
  float push = max(0.0, 1.0 - dl / 90.0);
  s += d / max(dl, 1.0) * push * push * 34.0 * uMotion;
  gl_Position = vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0);

  // shading: lit faces read dense, turned-away faces thin out
  float lit = max(dot(rn, uLight), 0.0);
  float rim = pow(1.0 - abs(rn.z), 2.0) * 0.35;
  float facing = rn.z > 0.3 ? 0.35 : 1.0;
  vec4 c = mix(paint(aK.x), paint(aK.y), smoothstep(0.3, 0.7, e));
  float a = (0.62 + 0.38 * lit + rim) * facing * c.a;

  if (m < 0.5) a *= mix(0.3, 1.0, e);
  else if (m < 2.5) a *= smoothstep(0.0, 0.12, k);
  else if (m > 3.5) a *= mix(1.0, 0.3, e);
  else a *= 1.0 - fl * 0.25;

  float dof = abs(r.z);
  float tw = 0.88 + 0.12 * sin(uTime * (1.2 + aR.z * 3.0) + aR.y * 90.0);
  a *= tw / (1.0 + dof * 0.6);

  // the Venn's red centre uses larger points so it reads as one solid shape
  float solid = m > 2.5 && m < 3.5 && aK.y > 1.5 && aK.y < 2.5 ? clamp(e, 0.0, 1.0) * 0.8 : 0.0;
  gl_PointSize = max(aR.x * (1.0 + solid) * persp * (1.0 + dof * 1.2) * uDpr, 1.0);
  vC = vec4(c.rgb, clamp(a, 0.0, 1.0));
}`;

const FS = `
precision mediump float;
varying vec4 vC;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  if (d > 1.0) discard;
  float a = vC.a * exp(-d * 1.5);
  gl_FragColor = vec4(vC.rgb * a, a);
}`;

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

export default function HeroParticles() {
  const glRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = glRef.current;
    const lc = labelRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    const ctx = lc?.getContext("2d");
    if (!canvas || !lc || !gl || !ctx) return;

    let dead = false;
    let cleanup = () => {};
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = reduce ? 0 : 1;
    const n = window.innerWidth < 900 ? 20000 : 42000;
    const root = getComputedStyle(document.documentElement);
    const display = root.getPropertyValue("--font-sora").trim() || "sans-serif";
    const body = root.getPropertyValue("--font-inter").trim() || "sans-serif";

    const init = () => {
      if (dead) return;
      const glyph = buildFdeGlyphs(display, n);
      const venn = buildVenn(n);

      /* ---- program ---- */
      const compile = (type: number, src: string) => {
        const sh = gl.createShader(type)!;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
        return sh;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(prog));
        return;
      }
      gl.useProgram(prog);

      /* ---- per-point data for each transition ---- */
      const { pts, grp, ord } = glyph;
      const cloud = new Float32Array(n * 3);
      const storyFrom = new Float32Array(n * 3);
      const flat = new Float32Array(n * 3);
      const rand = new Float32Array(n * 3);
      const storyG = new Float32Array(n * 3);
      const vennG = new Float32Array(n * 3);
      const cloudG = new Float32Array(n * 3);
      const storyK = new Float32Array(n * 2);
      const vennK = new Float32Array(n * 2);
      const cloudK = new Float32Array(n * 2);

      for (let i = 0; i < n; i++) {
        const g = grp[i];
        const j = i * 3;
        const big = Math.random();
        rand[j] = 0.85 + big * big * big * 2.1;
        rand[j + 1] = Math.random();
        rand[j + 2] = Math.random();
        flat[j + 2] = -1;

        // a loose cloud loosely shaped like the mark
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(Math.random() * 2 - 1);
        const rr = 0.45 + Math.random() ** 0.7 * 0.75;
        cloud[j] = pts[j] * 0.45 + Math.sin(ph) * Math.cos(th) * rr * 1.15;
        cloud[j + 1] = pts[j + 1] * 0.45 + Math.cos(ph) * rr * 0.6;
        cloud[j + 2] = Math.sin(ph) * Math.sin(th) * rr;

        const kind = g > 1.5 ? 2 : g; // DE ink, S, strike/F red
        storyK[i * 2] = storyK[i * 2 + 1] = kind;
        if (g < 1.5) {
          // SDE gathers from the cloud
          storyFrom.set(cloud.subarray(j, j + 3), j);
          storyG.set([0, GATHER.dur, T_GATHER + Math.random() * GATHER.spread], j);
        } else if (g < 2.5) {
          // the strike line grows out of its left end
          storyFrom.set([pts[j] - ord[i] * 0.55, pts[j + 1] + (Math.random() - 0.5) * 0.03, pts[j + 2]], j);
          storyG.set([1, 0.28, T_STRIKE + ord[i] * 0.3 + Math.random() * 0.06], j);
        } else {
          // F falls from above
          storyFrom.set(
            [pts[j] + (Math.random() - 0.5) * 0.12, pts[j + 1] + 1.5 + Math.random() * 0.35, pts[j + 2] - 0.2 + (Math.random() - 0.5) * 0.3],
            j,
          );
          storyG.set([2, 0.7, T_F + Math.random() * 0.25], j);
        }

        vennG.set([3, VENN_IN.dur, Math.random() * VENN_IN.spread], j);
        vennK[i * 2] = kind;
        vennK[i * 2 + 1] = venn.kind[i];
        cloudG.set([4, CLOUD_IN.dur, Math.random() * CLOUD_IN.spread], j);
        cloudK[i * 2] = venn.kind[i];
        cloudK[i * 2 + 1] = 0;
      }

      const buffers: Record<string, WebGLBuffer> = {};
      const attr = (name: string, data: Float32Array, size: number) => {
        const buf = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
        const loc = gl.getAttribLocation(prog, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        buffers[name] = buf;
      };
      attr("aFrom", storyFrom, 3);
      attr("aTo", pts, 3);
      attr("aNF", flat, 3);
      attr("aNT", glyph.nrm, 3);
      attr("aG", storyG, 3);
      attr("aK", storyK, 2);
      attr("aR", rand, 3);
      const upload = (set: Record<string, Float32Array>) => {
        for (const [name, data] of Object.entries(set)) {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
        }
      };

      const U = (name: string) => gl.getUniformLocation(prog, name);
      const u = {
        rot: U("uRot"),
        t: U("uT"),
        time: U("uTime"),
        scale: U("uScale"),
        dpr: U("uDpr"),
        motion: U("uMotion"),
        grey: U("uGrey"),
        kf: U("uKF"),
        kt: U("uKT"),
        center: U("uCenter"),
        res: U("uRes"),
        mouse: U("uMouse"),
        light: U("uLight"),
      };
      gl.uniform1f(u.motion, motion);
      gl.uniform3f(u.light, LIGHT[0], LIGHT[1], LIGHT[2]);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      /* ---- scene loop ---- */
      type Scene = "story" | "venn" | "cloud";
      let scene: Scene = "story";
      let t0 = performance.now();
      let swing = true; // the intro swings in from an angle on first play

      const go = (next: Scene, now: number) => {
        if (next === "story") upload({ aFrom: storyFrom, aTo: pts, aNF: flat, aNT: glyph.nrm, aG: storyG, aK: storyK });
        if (next === "venn") upload({ aFrom: pts, aTo: venn.pts, aNF: glyph.nrm, aNT: venn.nrm, aG: vennG, aK: vennK });
        if (next === "cloud") upload({ aFrom: venn.pts, aTo: cloud, aNF: venn.nrm, aNT: flat, aG: cloudG, aK: cloudK });
        scene = next;
        t0 = now;
      };

      /* ---- view state ---- */
      let w = 0;
      let h = 0;
      let dpr = 1;
      let raf = 0;
      let visible = false;
      let seen = false;
      let mx = -1e4;
      let my = -1e4;
      let tmx = -1e4;
      let tmy = -1e4;
      let px = 0;
      let py = 0;
      let tpx = 0;
      let tpy = 0;

      // Sizes come from the layout box, not the larger bleeding canvas.
      const boxW = () => w / (1 + 2 * BLEED_X);
      const boxH = () => h / (1 + 2 * BLEED_Y);
      const storyScale = () => {
        const bw = boxW();
        return Math.min(bw * (bw < 600 ? 0.37 : 0.45), (boxH() * 0.96) / glyph.height);
      };
      const vennScale = () => {
        const bw = boxW();
        return Math.min((bw * (bw < 600 ? 0.84 : 0.88)) / venn.width, (boxH() * 0.92) / venn.height);
      };
      const labelFont = (S: number) => Math.round(Math.min(Math.max(S * 0.07, 11), 17));

      const draw = (now: number) => {
        let sec = reduce ? 1e3 : (now - t0) / 1000;
        if (!reduce) {
          if (scene === "story" && sec > STORY_HOLD) go("venn", now);
          else if (scene === "venn" && sec > VENN_HOLD) go("cloud", now);
          else if (scene === "cloud" && sec > CLOUD_IN.spread + CLOUD_IN.dur + 0.05) {
            swing = false;
            go("story", now);
          }
          sec = (now - t0) / 1000;
        }
        const tm = reduce ? 0 : now / 1000;

        if (tmx < -1e3 || mx < -1e3) {
          mx = tmx;
          my = tmy;
        } else {
          mx += (tmx - mx) * 0.2;
          my += (tmy - my) * 0.2;
        }
        px += (tpx - px) * 0.05;
        py += (tpy - py) * 0.05;

        const intro = swing && scene === "story" ? (1 - Math.min(sec / 2.6, 1)) ** 3 : 0;
        const yaw = Math.sin(tm * 0.3) * 0.2 + px * 0.35 + intro * 0.7;
        const pitch = -0.08 + Math.sin(tm * 0.22) * 0.06 + py * 0.2 + intro * 0.15;
        const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
        // rows of Rx(pitch) * Ry(yaw), stored column-major
        const rot = [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy];

        const S = storyScale();
        const kv = vennScale() / S; // Venn units → story units
        const [kf, kt] = scene === "venn" ? [1, kv] : scene === "cloud" ? [kv, 1] : [1, 1];
        gl.uniformMatrix3fv(u.rot, false, new Float32Array(rot));
        gl.uniform1f(u.t, sec);
        gl.uniform1f(u.time, tm);
        gl.uniform1f(u.scale, S);
        gl.uniform1f(u.dpr, dpr);
        gl.uniform1f(u.grey, scene === "story" ? clamp01((sec - T_GREY) / 0.6) : 1);
        gl.uniform1f(u.kf, kf);
        gl.uniform1f(u.kt, kt);
        gl.uniform2f(u.center, w / 2, h / 2);
        gl.uniform2f(u.res, w, h);
        gl.uniform2f(u.mouse, mx, my);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, n);

        // Venn labels
        ctx.clearRect(0, 0, w, h);
        const la =
          scene === "venn"
            ? clamp01((sec - VENN_IN.spread - VENN_IN.dur + 0.15) / 0.35)
            : scene === "cloud"
              ? 1 - clamp01(sec / 0.2)
              : 0;
        if (la <= 0) return;
        const fs = labelFont(S * kv);
        ctx.font = `600 ${fs}px ${body}`;
        const bold = `700 ${fs}px ${body}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (const l of venn.labels) {
          const [x, y, z] = l.at.map((v) => v * kv);
          const rx = rot[0] * x + rot[3] * y + rot[6] * z;
          const ry = rot[1] * x + rot[4] * y + rot[7] * z;
          const rz = rot[2] * x + rot[5] * y + rot[8] * z;
          const p = DIST / (DIST + rz);
          const lx = w / 2 + rx * S * p;
          const ly = h / 2 - ry * S * p;
          const lh = fs * 1.18;
          ctx.font = l.centre ? bold : `600 ${fs}px ${body}`;
          ctx.fillStyle = `rgba(5,5,5,${la})`;
          l.text.forEach((line, i) => ctx.fillText(line, lx, ly + (i - (l.text.length - 1) / 2) * lh));
        }
      };

      const loop = (now: number) => {
        draw(now);
        raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
      };
      const start = () => {
        if (!raf && visible && !reduce) raf = requestAnimationFrame(loop);
      };

      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const r = canvas.getBoundingClientRect();
        w = r.width;
        h = r.height;
        for (const c of [canvas, lc]) {
          c.width = Math.round(w * dpr);
          c.height = Math.round(h * dpr);
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (!raf) draw(performance.now());
      };

      // Start over from the story whenever the hero comes back into view.
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !seen) {
          seen = true;
          swing = true;
          go("story", performance.now());
        }
        if (!visible) seen = false;
        if (visible) start();
      });
      io.observe(canvas);
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const onMove = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const inside = x >= -40 && y >= -40 && x <= r.width + 40 && y <= r.height + 40;
        tmx = inside ? x : -1e4;
        tmy = inside ? y : -1e4;
        tpx = inside ? Math.max(-1, Math.min(1, (x / r.width) * 2 - 1)) : 0;
        tpy = inside ? Math.max(-1, Math.min(1, (y / r.height) * 2 - 1)) : 0;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      cleanup = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        gl.deleteProgram(prog);
        Object.values(buffers).forEach((b) => gl.deleteBuffer(b));
      };
    };

    // Letters are sampled from the real display face, so wait for it.
    document.fonts.load(`600 100px ${display}`).then(init, init);

    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        inset: `${-BLEED_Y * 100}% ${-BLEED_X * 100}%`,
        // soft fade on all four sides: no visible canvas edge
        maskImage: EDGE_FADE,
        WebkitMaskImage: EDGE_FADE,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <canvas ref={glRef} className="absolute inset-0 size-full" />
      <canvas ref={labelRef} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  );
}
