"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const colors = { blue: "var(--blue)", orange: "var(--orange)", ink: "var(--ink)" };
export type GlyphColor = keyof typeof colors;
// The order cells change in, as a delay step for each of the nine cells.
const ORDER = {
  together: [0, 0, 0, 0, 0, 0, 0, 0, 0],
  radial: [8, 1, 2, 7, 0, 3, 6, 5, 4],
  columns: [0, 3, 6, 1, 4, 7, 2, 5, 8],
  cascade: [0, 1, 3, 2, 4, 6, 5, 7, 8],
  implode: [0, 4, 1, 7, 8, 5, 3, 6, 2],
  rise: [6, 7, 8, 3, 4, 5, 0, 1, 2],
};
export type GlyphOrder = keyof typeof ORDER;
// Short pattern stories for the four services: frames play in turn and the last one stays while hovered.
const STORIES = {
  request: ["000100000", "000110000", "000111000", "001011001", "101010101", "111010111", "111111111", "010111010"],
  gate: ["111000111", "101000101", "100000001", "000010000", "010010010", "010111010", "111111111", "111101111"],
  cart: ["000000010", "000000111", "000111111", "111111111", "101111101", "101010101", "111111111", "101111111"],
  blocks: ["100000000", "100000001", "101000101", "101010101", "111010111", "110111011", "111111111", "011111110"],
};
export type GlyphStory = keyof typeof STORIES;
const HOME = "000010000", FULL = "111111111";

// 3x3 block glyph. It answers to its card or row on hover, and siblings in a group shrink to one dot.
export default function Glyph({ pattern, color = "ink", size = 32, order = "together", story, cycle, dormant }: { pattern: string; color?: GlyphColor; size?: number; order?: GlyphOrder; story?: GlyphStory; cycle?: boolean; dormant?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = ref.current!, cells = [...box.children];
    const host = box.closest<HTMLElement>("[data-glyph-host]") ?? box;
    const group = box.closest<HTMLElement>("[data-glyph-group]");
    let now = pattern, awake = !dormant, hovered = false, timer = 0, tl: gsap.core.Timeline | undefined;
    const add = (line: gsap.core.Timeline, to: string, how: GlyphOrder, seconds: number, at: number) => {
      cells.forEach((cell, i) => {
        if (now[i] !== to[i]) line.to(cell, { opacity: +to[i], scale: to[i] === "1" ? 1 : 0.8, duration: seconds, ease: "power4.out" }, at + ORDER[how][i] * 0.02);
      });
      now = to;
    };
    const show = (to: string, how: GlyphOrder = order) => {
      tl?.kill();
      // A killed timeline can stop between frames, so settle every cell.
      now = cells.map((c) => (+gsap.getProperty(c, "opacity") > 0.99 ? "1" : +gsap.getProperty(c, "opacity") < 0.01 ? "0" : "x")).join("");
      add((tl = gsap.timeline()), to, how, 0.2, 0);
    };
    const play = (after?: () => void) => {
      show(HOME, "implode");
      const line = tl!, styles: GlyphOrder[] = ["cascade", "implode", "columns", "radial", "rise"];
      STORIES[story!].forEach((f, i) => add(line, f, styles[i % styles.length], 0.08, 0.2 + i * 0.27));
      if (after) line.call(after);
    };
    const loop = () => { timer = window.setTimeout(() => { if (!hovered) play(() => { timer = window.setTimeout(() => { if (!hovered) show(pattern); loop(); }, 900); }); else loop(); }, 3000 + Math.random() * 1000); };
    const wake = () => { awake = true; show(pattern); };
    if (dormant) { now = "000000000"; gsap.set(cells, { opacity: 0, scale: 0.8 }); box.addEventListener("glyph:on", wake); }
    const enter = () => {
      if (!awake) return;
      hovered = true;
      if (story) play(); else show(FULL);
      group?.dispatchEvent(new CustomEvent("glyph", { detail: host }));
    };
    const leave = () => { if (!awake) return; hovered = false; show(pattern); group?.dispatchEvent(new CustomEvent("glyph", { detail: null })); };
    const sibling = (e: Event) => {
      const active = (e as CustomEvent<Element | null>).detail;
      if (active !== host && !hovered) show(active ? HOME : pattern, "together");
    };
    const focus = () => host.matches(":focus-visible") && enter();
    host.addEventListener("mouseenter", enter);
    host.addEventListener("mouseleave", leave);
    host.addEventListener("focusin", focus);
    host.addEventListener("focusout", leave);
    group?.addEventListener("glyph", sibling);
    if (cycle && story) timer = window.setTimeout(() => play(() => { timer = window.setTimeout(() => { if (!hovered) show(pattern); loop(); }, 900); }), 1000 + Math.random() * 2000);
    return () => {
      clearTimeout(timer);
      tl?.kill();
      box.removeEventListener("glyph:on", wake);
      host.removeEventListener("mouseenter", enter);
      host.removeEventListener("mouseleave", leave);
      host.removeEventListener("focusin", focus);
      host.removeEventListener("focusout", leave);
      group?.removeEventListener("glyph", sibling);
    };
  }, [pattern, order, story, cycle, dormant]);
  return (
    <div ref={ref} className="glyph" style={{ width: size, height: size, color: colors[color] }} aria-hidden>
      {pattern.split("").map((c, i) => <i key={i} style={c === "1" ? undefined : { opacity: 0, transform: "scale(0.8)" }} />)}
    </div>
  );
}
