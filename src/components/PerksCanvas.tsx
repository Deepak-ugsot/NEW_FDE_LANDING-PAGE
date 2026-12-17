"use client";

import { useEffect, useRef } from "react";
import { buildScene, type Scene, type SceneKey } from "@/lib/perk-scenes";

/**
 * Particle display for "What ₹99 unlocks" (WebGL, no dependencies).
 *
 * Tens of thousands of soft, additive points form the active row's 3D object
 * (src/lib/perk-scenes.ts). Points are lit from their surface normals, fade
 * and grow with distance from the focal plane, twinkle, drift a little and
 * scatter away from the pointer. On a row change every point bursts outward
 * and flies to its slot in the next object. Small bracketed labels are drawn
 * on a 2D canvas laid over the WebGL one.
 *
 * Runs only while on screen. With reduced motion it draws still frames and
 * switches objects without the burst. Without WebGL the dark panel stays
 * empty (the list beside it carries every fact).
 */

const MORPH = 0.42; // seconds one point travels
const SPREAD = 0.12; // max start delay, seconds
const DIST = 3.2; // camera distance
const LIGHT = (() => {
  const v = [-0.45, 0.6, -0.66];
  const l = Math.hypot(...v);
  return v.map((x) => x / l);
})();

const VS = `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec3 aNF;
attribute vec3 aNT;
attribute vec4 aR;   // delay, size, phase, twinkle
attribute vec2 aK;   // kind from, kind to
uniform mat3 uRot;
uniform float uT, uTime, uScale, uDpr, uMotion;
uniform vec2 uCenter, uRes, uMouse;
uniform vec3 uLight;
varying vec4 vC;

float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

void main() {
  float k = clamp((uT - aR.x * ${SPREAD.toFixed(2)}) / ${MORPH.toFixed(2)}, 0.0, 1.0);
  float e = ease(k);
  float burst = sin(k * 3.14159265) * uMotion;
  vec3 sw = vec3(sin(aR.z * 43.0), cos(aR.z * 31.0), sin(aR.z * 57.0));
  vec3 p = mix(aFrom, aTo, e);
  p += (normalize(p + sw * 0.3 + vec3(1e-3)) * 0.4 + sw * 0.35) * burst;
  p += vec3(sin(uTime * 0.7 + aR.z * 40.0), cos(uTime * 0.6 + aR.z * 25.0), sin(uTime * 0.5 + aR.z * 33.0)) * 0.006 * uMotion;
  vec3 n = normalize(mix(aNF, aNT, e) + vec3(1e-4));

  vec3 r = uRot * p;
  vec3 rn = uRot * n;
  float persp = ${DIST.toFixed(1)} / (${DIST.toFixed(1)} + r.z);
  vec2 s = uCenter + vec2(r.x, -r.y) * uScale * persp;

  vec2 d = s - uMouse;
  float dl = length(d);
  float push = max(0.0, 1.0 - dl / 95.0);
  s += d / max(dl, 1.0) * push * push * 38.0 * uMotion;
  gl_Position = vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0);

  float kind = e > 0.5 ? aK.y : aK.x;
  float lit = 0.32 + 0.95 * max(dot(rn, uLight), 0.0);
  float rim = pow(1.0 - abs(rn.z), 3.0) * 0.3;
  float facing = rn.z > 0.2 ? 0.3 : 1.0;
  float a = (lit + rim) * facing;
  vec3 col = vec3(0.96, 0.96, 0.93);
  if (kind > 0.5 && kind < 1.5) { col = vec3(1.0, 0.2, 0.22); a = a * 0.8 + 0.45; }
  else if (kind > 1.5 && kind < 2.5) { a *= 0.26; }
  else if (kind > 2.5) { a = 0.6; }

  float dof = abs(r.z + 0.05);
  float tw = 0.75 + 0.25 * sin(uTime * (1.2 + aR.w * 3.0) + aR.z * 90.0);
  a *= tw / (1.0 + dof * 1.5);
  a *= 1.0 - burst * 0.3;
  a += push * 0.25 * uMotion;

  gl_PointSize = max(aR.y * persp * (1.0 + dof * 1.4) * uDpr, 1.0);
  vC = vec4(col, clamp(a, 0.0, 1.0) * 0.55);
}`;

const FS = `
precision mediump float;
varying vec4 vC;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  if (d > 1.0) discard;
  float a = vC.a * exp(-d * 2.6);
  gl_FragColor = vec4(vC.rgb * a, a);
}`;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function PerksCanvas({ scenes, active }: { scenes: SceneKey[]; active: number }) {
  const glRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLCanvasElement>(null);
  const goRef = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const canvas = glRef.current;
    const lc = labelRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    const ctx = lc?.getContext("2d");
    if (!canvas || !lc || !gl || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = reduce ? 0 : 1;
    const n = window.innerWidth < 900 ? 14000 : 26000;
    const built: Scene[] = scenes.map((k) => buildScene(k, n));
    const font = `500 12px ${getComputedStyle(document.body).fontFamily}`;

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

    /* ---- per-point data ---- */
    const from = new Float32Array(built[0].pts);
    const to = new Float32Array(built[0].pts);
    const nf = new Float32Array(built[0].nrm);
    const nt = new Float32Array(built[0].nrm);
    const kinds = new Float32Array(n * 2);
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      kinds[i * 2] = kinds[i * 2 + 1] = built[0].kind[i];
      rand[i * 4] = Math.random();
      const big = Math.random();
      rand[i * 4 + 1] = 0.9 + big * big * big * 2.6;
      rand[i * 4 + 2] = Math.random();
      rand[i * 4 + 3] = Math.random();
    }

    const buffers: Record<string, WebGLBuffer> = {};
    const attr = (name: string, data: Float32Array, size: number, dynamic: boolean) => {
      const buf = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      buffers[name] = buf;
    };
    attr("aFrom", from, 3, true);
    attr("aTo", to, 3, true);
    attr("aNF", nf, 3, true);
    attr("aNT", nt, 3, true);
    attr("aK", kinds, 2, true);
    attr("aR", rand, 4, false);
    const upload = (name: string, data: Float32Array) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    };

    const U = (name: string) => gl.getUniformLocation(prog, name);
    const u = {
      rot: U("uRot"),
      t: U("uT"),
      time: U("uTime"),
      scale: U("uScale"),
      dpr: U("uDpr"),
      motion: U("uMotion"),
      center: U("uCenter"),
      res: U("uRes"),
      mouse: U("uMouse"),
      light: U("uLight"),
    };
    gl.uniform1f(u.motion, motion);
    gl.uniform3f(u.light, LIGHT[0], LIGHT[1], LIGHT[2]);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    /* ---- state ---- */
    let target = 0;
    let t0 = -1e9;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let mx = -1e4; // pointer, CSS px in the canvas (smoothed)
    let my = -1e4;
    let tmx = -1e4;
    let tmy = -1e4;
    let px = 0; // tilt from the pointer, -1..1 (smoothed)
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let rotM = new Float32Array(9);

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

    const scale = () => Math.min(w * 0.42, h * 0.44);
    const center = (): [number, number] => [w / 2, h / 2 - 10];

    const draw = (now: number) => {
      const tm = reduce ? 0 : now / 1000;
      const sec = reduce ? 1e3 : (now - t0) / 1000;

      // smooth pointer and tilt
      if (tmx < -1e3 || mx < -1e3) {
        mx = tmx;
        my = tmy;
      } else {
        mx += (tmx - mx) * 0.18;
        my += (tmy - my) * 0.18;
      }
      px += (tpx - px) * 0.05;
      py += (tpy - py) * 0.05;

      const yaw = Math.sin(tm * 0.21) * 0.42 + px * 0.3;
      const pitch = -0.24 + Math.sin(tm * 0.16) * 0.06 + py * 0.14;
      const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      // rows of Rx(pitch) * Ry(yaw), stored column-major
      rotM = new Float32Array([cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]);

      const S = scale();
      const [ox, oy] = center();
      gl.uniformMatrix3fv(u.rot, false, rotM);
      gl.uniform1f(u.t, sec);
      gl.uniform1f(u.time, tm);
      gl.uniform1f(u.scale, S);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform2f(u.center, ox, oy);
      gl.uniform2f(u.res, w, h);
      gl.uniform2f(u.mouse, mx, my);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, n);

      // labels
      ctx.clearRect(0, 0, w, h);
      const la = reduce ? 1 : Math.min(Math.max((sec - MORPH - SPREAD + 0.05) / 0.2, 0), 1);
      if (la <= 0) return;
      ctx.font = font;
      ctx.textBaseline = "middle";
      ctx.lineWidth = 1;
      for (const l of built[target].labels) {
        const [x, y, z] = l.at;
        const rx = rotM[0] * x + rotM[3] * y + rotM[6] * z;
        const ry = rotM[1] * x + rotM[4] * y + rotM[7] * z;
        const rz = rotM[2] * x + rotM[5] * y + rotM[8] * z;
        const p = DIST / (DIST + rz);
        const lx = ox + rx * S * p;
        const ly = oy - ry * S * p;
        const b = 6;
        ctx.strokeStyle = `rgba(245,245,242,${0.8 * la})`;
        ctx.beginPath();
        for (const [dx, dy] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          const cx = lx + dx * b;
          const cyy = ly + dy * b;
          ctx.moveTo(cx, cyy - dy * 3);
          ctx.lineTo(cx, cyy);
          ctx.lineTo(cx - dx * 3, cyy);
        }
        ctx.stroke();
        const tw = ctx.measureText(l.text).width;
        const right = lx + 14 + tw < w - 16;
        const tx = right ? lx + 14 : lx - 14 - tw;
        ctx.fillStyle = `rgba(11,11,11,${0.55 * la})`;
        ctx.fillRect(tx - 4, ly - 9, tw + 8, 18);
        ctx.fillStyle = `rgba(245,245,242,${0.92 * la})`;
        ctx.fillText(l.text, tx, ly);
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf && visible && !reduce) raf = requestAnimationFrame(loop);
    };

    goRef.current = (i: number) => {
      if (i === target || !built[i]) return;
      // Freeze where every point is right now (same maths as the shader).
      const sec = (performance.now() - t0) / 1000;
      for (let p = 0; p < n; p++) {
        const k = reduce ? 1 : Math.min(Math.max((sec - rand[p * 4] * SPREAD) / MORPH, 0), 1);
        const e = ease(k);
        const burst = Math.sin(k * Math.PI) * motion;
        const ph = rand[p * 4 + 2];
        const sw = [Math.sin(ph * 43), Math.cos(ph * 31), Math.sin(ph * 57)];
        const j = p * 3;
        const q = [0, 1, 2].map((c) => from[j + c] + (to[j + c] - from[j + c]) * e);
        const dir = [q[0] + sw[0] * 0.3, q[1] + sw[1] * 0.3, q[2] + sw[2] * 0.3];
        const dl = Math.hypot(dir[0], dir[1], dir[2]) || 1;
        const nn = [0, 1, 2].map((c) => nf[j + c] + (nt[j + c] - nf[j + c]) * e);
        const nl = Math.hypot(nn[0], nn[1], nn[2]) || 1;
        for (let c = 0; c < 3; c++) {
          from[j + c] = q[c] + ((dir[c] / dl) * 0.4 + sw[c] * 0.35) * burst;
          nf[j + c] = nn[c] / nl;
        }
        kinds[p * 2] = e > 0.5 ? kinds[p * 2 + 1] : kinds[p * 2];
        kinds[p * 2 + 1] = built[i].kind[p];
      }
      to.set(built[i].pts);
      nt.set(built[i].nrm);
      upload("aFrom", from);
      upload("aTo", to);
      upload("aNF", nf);
      upload("aNT", nt);
      upload("aK", kinds);
      target = i;
      t0 = performance.now();
      if (!raf) draw(t0);
      start();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      tmx = inside ? x : -1e4;
      tmy = inside ? y : -1e4;
      tpx = inside ? (x / r.width) * 2 - 1 : 0;
      tpy = inside ? (y / r.height) * 2 - 1 : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      goRef.current = () => {};
      gl.deleteProgram(prog);
      Object.values(buffers).forEach((b) => gl.deleteBuffer(b));
    };
  }, [scenes]);

  useEffect(() => {
    goRef.current(active);
  }, [active]);

  return (
    <>
      <canvas ref={glRef} className="absolute inset-0 size-full" />
      <canvas ref={labelRef} className="pointer-events-none absolute inset-0 size-full" />
    </>
  );
}
