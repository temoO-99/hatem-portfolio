"use client";
import { useEffect, useRef } from "react";

export type Draw = (now: number, dt: number) => void;
export type Setup = (ctx: CanvasRenderingContext2D, w: number, h: number) => Draw;

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
export const inOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
export const inOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
export const outCubic = (t: number) => 1 - (1 - t) ** 3;
export const between = (a: number, b: number) => a + Math.random() * (b - a);
export const any = <T,>(list: readonly T[]) => list[(Math.random() * list.length) | 0];
export const INK = "25,24,24", BLUE = "27,93,239", SKY = "74,127,247", ORANGE = "226,83,39", GREEN = "34,197,94";

// Steps through named phases with fixed lengths and reports how far the current one is (0 to 1).
export function phases<K extends string>(steps: [K, number][], onEnter?: (k: K) => void) {
  let i = 0, t = 0;
  return (dt: number): [K, number, number] => {
    t += dt;
    while (t >= steps[i][1]) { t -= steps[i][1]; i = (i + 1) % steps.length; onEnter?.(steps[i][0]); }
    return [steps[i][0], t / steps[i][1], t];
  };
}

// Sizes a canvas to its box and draws only while it is on screen. `dt` is capped so a paused tab doesn't jump.
export function useLoop(setup: Setup, interval = 16) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let draw: Draw = () => {}, raf = 0, last = 0, seen = false;
    const size = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (!w || !h || (canvas.width === Math.round(w * dpr) && canvas.height === Math.round(h * dpr))) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw = setup(ctx, w, h);
      // Without motion, run ahead a few seconds and keep that one frame.
      if (still()) for (let t = 0; t <= 6000; t += 50) draw(t, 50);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < interval - 2 || document.documentElement.dataset.fx === "off") return;
      const dt = Math.min(now - last, 100);
      last = now;
      draw(now, dt);
    };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      if (still()) return;
      if (e.isIntersecting && !seen) raf = requestAnimationFrame(frame);
      else if (!e.isIntersecting) cancelAnimationFrame(raf);
      seen = e.isIntersecting;
    }, { rootMargin: "100px" });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [setup, interval]);
  return ref;
}
