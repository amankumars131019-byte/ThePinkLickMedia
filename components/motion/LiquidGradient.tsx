"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Animated liquid gradient: large soft brand-colour blobs that drift, merge and morph on a dark base.
 *
 * - One small WebGL fragment shader (warped metaball field), no library.
 * - Colours are read from the theme CSS variables, so the palette follows the design tokens.
 * - Rendered at a fraction of the screen resolution (it is a blur, so it upscales cleanly).
 * - Only animates while on screen and while the tab is visible; starts after the page is idle.
 * - prefers-reduced-motion: draws one still frame. No WebGL: the CSS fallback glow stays.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uDeep;
uniform vec3 uPink;
uniform vec3 uBlush;
uniform float uIntensity;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main(){
  // Measure in units of the shorter side so blobs keep their size on portrait phones
  vec2 dims = uRes / min(uRes.x, uRes.y);
  vec2 p = gl_FragCoord.xy / min(uRes.x, uRes.y);
  float t = uTime;
  // Gentle low-frequency warp so the blobs bend like liquid instead of staying round
  p += 0.22 * vec2(noise(p * 1.3 + vec2(t * 0.5, 0.0)) - 0.5, noise(p * 1.3 + vec2(7.3, -t * 0.4)) - 0.5);
  // Six large soft blobs orbiting on different paths (metaball field)
  float f = 0.0;
  for (int i = 0; i < 6; i++) {
    float k = float(i);
    vec2 c = dims * (0.5 + 0.48 * vec2(sin(t * (0.31 + 0.07 * k) + k * 1.9), cos(t * (0.27 + 0.05 * k) + k * 2.7)));
    float r = 0.24 + 0.09 * sin(t * 0.6 + k * 1.3);
    vec2 d = p - c;
    f += exp(-dot(d, d) / (r * r));
  }
  vec3 col = mix(uBase, uDeep, smoothstep(0.08, 0.5, f));
  col = mix(col, uPink, smoothstep(0.45, 0.95, f));
  col = mix(col, mix(uPink, uBlush, 0.55), smoothstep(1.05, 1.7, f) * 0.85);
  col = mix(uBase, col, uIntensity);
  gl_FragColor = vec4(col, 1.0);
}`;

/** Resolve any CSS colour (hex, rgb, oklch…) to linear 0–1 RGB via a 1px 2D canvas. */
function cssColor(name: string): [number, number, number] {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "black";
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function LiquidGradient({
  className,
  intensity = 1,
  speed = 1,
  resolution = 0.35,
}: {
  className?: string;
  /** 0–1, how strongly the colours show over the dark base */
  intensity?: number;
  /** Animation speed multiplier */
  speed?: number;
  /** Render scale relative to CSS pixels */
  resolution?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes");
    const uTime = u("uTime");
    gl.uniform3fv(u("uBase"), cssColor("--color-ink-black"));
    gl.uniform3fv(u("uDeep"), cssColor("--color-deep-magenta"));
    gl.uniform3fv(u("uPink"), cssColor("--color-hot-pink"));
    gl.uniform3fv(u("uBlush"), cssColor("--color-soft-blush"));
    gl.uniform1f(u("uIntensity"), intensity);

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * resolution));
      const h = Math.max(1, Math.round(canvas.clientHeight * resolution));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    // Random start so each instance looks different; time only advances while animating.
    let time = Math.random() * 50;
    let last = 0;
    let raf = 0;
    let onScreen = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const draw = () => {
      resize();
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    };
    const frame = (now: number) => {
      if (last) time += Math.min(now - last, 50) * 0.0004 * speed;
      last = now;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (reduce.matches) return draw();
      if (onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    const ro = new ResizeObserver(() => draw());
    const start = () => {
      io.observe(canvas);
      ro.observe(canvas);
      draw();
    };
    // Wait for the page to settle so the shader never competes with first paint.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300);
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);

    return () => {
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [intensity, speed, resolution]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-1000", className)}
    />
  );
}
