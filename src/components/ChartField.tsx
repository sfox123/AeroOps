"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ChartField: a WebGL2 contour field that reads as an aeronautical chart,
 * isobars or bathymetry. The pointer acts as a slow "pressure system" that
 * bends the lines. Mode "water" adds ripple rings from a dock point.
 *
 * Performance: ~1 full-screen fragment pass, capped at 30 fps, DPR ≤ 1.5,
 * paused when off-screen or the tab is hidden. With prefers-reduced-motion or
 * animate={false}, renders a single still frame. No WebGL2 → CSS fallback.
 */

const VERT = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseAmt;
uniform float uMode;
uniform vec2 uOrigin;

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 r = mat2(.8,.6,-.6,.8);
  for(int i=0;i<5;i++){ v += a*noise(p); p = r*p*2.02; a *= .5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x*aspect, uv.y);
  float t = uTime * .018;

  // Base field: slow-drifting terrain
  vec2 q = p*1.6 + vec2(t*.6, -t*.35);
  float h = fbm(q + fbm(q*.7 + t)*.6);

  // Pointer pressure system
  vec2 m = vec2(uMouse.x*aspect, uMouse.y);
  float dm = distance(p, m);
  h += uMouseAmt * .22 * exp(-dm*dm*7.);

  // Water mode: rings from a dock point
  if (uMode > .5) {
    vec2 o2 = vec2(uOrigin.x*aspect, uOrigin.y);
    float d = distance(p, o2);
    h = mix(h, h*.35 + d*2.2 - uTime*.03, .75);
  }

  float levels = uMode > .5 ? 26. : 22.;
  float v = h * levels;
  float fw = fwidth(v);
  float lineMinor = smoothstep(.5 - fw*1.25, .5, abs(fract(v) - .5));

  float vi = v / 5.;
  float fwi = fwidth(vi);
  float lineIndex = smoothstep(.5 - fwi*1.6, .5, abs(fract(vi) - .5));

  // Graticule: faint chart grid
  vec2 g = gl_FragCoord.xy / 96.;
  vec2 gw = fwidth(g);
  vec2 gl = smoothstep(.5 - gw, vec2(.5), abs(fract(g) - .5));
  float grid = max(gl.x, gl.y);

  vec3 bg = mix(vec3(.020,.058,.118), vec3(.043,.122,.227), smoothstep(-.2, 1.2, uv.y*.6 + uv.x*.5));
  vec3 ink = uMode > .5 ? vec3(.56,.74,.9) : vec3(.61,.765,.902);

  float glow = exp(-dm*dm*9.) * uMouseAmt;
  vec3 col = bg;
  col += ink * lineMinor * (.13 + glow*.25);
  col += ink * lineIndex * (.22 + glow*.35);
  col += vec3(.65,.69,.74) * grid * .045;

  // vignette
  float vig = smoothstep(1.25, .25, distance(uv, vec2(.62,.45)));
  col *= mix(.72, 1., vig);
  o = vec4(col, 1.);
}`;

function initField(
canvas: HTMLCanvasElement,
mode: "chart" | "water",
animate: boolean,
ox: number,
oy: number,
onFail: () => void,
): (() => void) | undefined {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) {
    onFail();
    return;
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    onFail();
    return;
  }
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    onFail();
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {
    res: gl.getUniformLocation(prog, "uRes"),
    time: gl.getUniformLocation(prog, "uTime"),
    mouse: gl.getUniformLocation(prog, "uMouse"),
    amt: gl.getUniformLocation(prog, "uMouseAmt"),
    mode: gl.getUniformLocation(prog, "uMode"),
    origin: gl.getUniformLocation(prog, "uOrigin"),
  };
  gl.uniform1f(u.mode, mode === "water" ? 1 : 0);
  gl.uniform2f(u.origin, ox, oy);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // No GPU (software rasteriser such as SwiftShader/llvmpipe) or Save-Data: one still frame only.
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
  const software = /swiftshader|llvmpipe|software|basic render/i.test(renderer);
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const moving = animate && !reduced && !software && !saveData;
  const small = window.innerWidth < 768;

  const mouse = { x: 0.7, y: 0.45, tx: 0.7, ty: 0.45, amt: 0, tamt: 0 };
  let start = performance.now() - 40_000 * Math.random();
  let raf = 0;
  let last = 0;
  let visible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(u.res, w, h);
  };

  const draw = (now: number) => {
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    mouse.amt += (mouse.tamt - mouse.amt) * 0.03;
    gl.uniform1f(u.time, (now - start) / 1000);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.uniform1f(u.amt, mouse.amt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    if (now - last < 33) return; // ~30 fps
    last = now;
    draw(now);
  };

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    mouse.tx = (e.clientX - r.left) / r.width;
    mouse.ty = 1 - (e.clientY - r.top) / r.height;
    mouse.tamt = 1;
  };
  const onLeave = () => {
    mouse.tamt = 0;
  };

  resize();
  const ro = new ResizeObserver(() => {
    resize();
    if (!moving) draw(performance.now());
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(canvas);

  if (moving) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    draw(performance.now());
    raf = requestAnimationFrame(loop);
  } else {
    start = performance.now() - 52_000;
    draw(performance.now());
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}


type Props = {
  mode?: "chart" | "water";
  animate?: boolean;
  /** Water-mode ripple origin in 0..1 (x from left, y from bottom) */
  origin?: [number, number];
  className?: string;
};

export default function ChartField({ mode = "chart", animate = true, origin, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [ox, oy] = origin ?? [0.78, 0.25];

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    type IdleWin = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const w = window as IdleWin;
    let idleId = 0;
    // Initialise WebGL only when the canvas is near the viewport, and only once the
    // browser is idle, so shader compilation never blocks first paint or input.
    const gate = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        gate.disconnect();
        const run = () => {
          if (!cancelled) cleanup = initField(canvas, mode, animate, ox, oy, () => setFailed(true));
        };
        if (w.requestIdleCallback) idleId = w.requestIdleCallback(run, { timeout: 2000 });
        else idleId = window.setTimeout(run, 600);
      },
      { rootMargin: "200px" },
    );
    gate.observe(canvas);
    return () => {
      cancelled = true;
      gate.disconnect();
      if (w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      else clearTimeout(idleId);
      cleanup?.();
    };
  }, [mode, animate, ox, oy]);

  if (failed) return <div className={`chart-fallback ${className ?? ""}`} aria-hidden="true" />;
  return <canvas ref={ref} className={`chart-canvas ${className ?? ""}`} aria-hidden="true" />;
}
