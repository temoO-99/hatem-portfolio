"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { load } from "./Chrome";
import { any, outCubic, still as reduced } from "./loop";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const OUT = "power4.out";
const SETS = { blocks: [..."░▒▓█▄▀▌▐■▪▫▬▲▼◄►"], binary: ["0", "1"], code: [..."!<>-_\\/[]{}=+*^?#____"] };
type Stop = () => void;

// Runs `step` every frame until it returns true.
function animate(step: (ms: number, frame: number) => boolean): Stop {
  const t0 = performance.now();
  let raf = 0, frame = 0;
  const run = (now: number) => { if (!step(Math.max(now - t0, 0), ++frame)) raf = requestAnimationFrame(run); };
  raf = requestAnimationFrame(run);
  return () => cancelAnimationFrame(raf);
}

// Splits text into fixed-width letters so changing characters never moves the line.
function letters(el: HTMLElement, text: string) {
  el.replaceChildren(...[...text].map((c) => { const s = document.createElement("span"); s.className = "letter"; s.textContent = c === " " ? "\u00a0" : c; return s; }));
  const spans = [...el.children] as HTMLElement[];
  spans.map((s) => s.getBoundingClientRect().width).forEach((w, i) => { spans[i].style.width = `${w}px`; });
  return spans;
}

// Hero lines compile from noise, left to right.
function compile(el: HTMLElement, set: string[], ms: number): Stop {
  const text = el.textContent!, spans = letters(el, text);
  const noise = (from: number) => spans.forEach((s, i) => { if (i >= from && text[i] !== " ") s.textContent = any(set); });
  noise(0);
  return animate((t, frame) => {
    const p = Math.min(t / ms, 1), done = Math.floor(p * p * text.length);
    for (let i = 0; i < done; i++) spans[i].textContent = text[i] === " " ? "\u00a0" : text[i];
    if (frame % 5 === 0) noise(done);
    if (p === 1) el.textContent = text;
    return p === 1;
  });
}

// Swaps one word for another: every letter morphs its width while its character resolves.
function morph(el: HTMLElement, to: string, done?: Stop): Stop {
  const from = el.textContent!.replace(/\u00a0/g, " "), n = Math.max(from.length, to.length);
  const target = letters(el, to).map((s) => parseFloat(s.style.width)), spans = letters(el, from), start = spans.map((s) => parseFloat(s.style.width));
  while (spans.length < n) { const s = document.createElement("span"); s.className = "letter"; el.append(s); spans.push(s); }
  const settle = spans.map((_, i) => (i / n) * 0.55 + Math.random() * 0.3);
  return animate((t, frame) => {
    const p = Math.min(t / 800, 1), w = outCubic(Math.min(p * 1.3, 1));
    spans.forEach((s, i) => {
      const a = start[i] ?? 0, b = target[i] ?? 0;
      s.style.width = `${a + (b - a) * w}px`;
      if (i < to.length && p >= settle[i]) s.textContent = to[i] === " " ? "\u00a0" : to[i];
      else if (i >= to.length && a + (b - a) * w < 1) s.textContent = "";
      else if (frame % 4 === 0 || frame === 1) s.textContent = any(SETS.blocks);
    });
    if (p === 1) { el.textContent = to; done?.(); }
    return p === 1;
  });
}

// Page titles: symbols settle into letters, a third of a letter per tick.
function scramble(el: HTMLElement, text: string): Stop {
  let n = 0;
  const id = window.setInterval(() => {
    n += 1 / 3;
    el.textContent = [...text].map((c, i) => (c === " " || i < n ? c : any(SETS.code))).join("");
    if (n >= text.length) { el.textContent = text; clearInterval(id); }
  }, 600 / text.length);
  return () => clearInterval(id);
}

// Types text out behind a blinking caret. The rest of the line stays in place, invisible, so nothing reflows.
function type(el: HTMLElement, delay: number, ms: number): Stop {
  const nodes = [...el.childNodes], text = el.textContent!;
  const shown = document.createElement("span"), caret = document.createElement("i"), rest = document.createElement("span");
  caret.className = "caret";
  rest.style.opacity = "0";
  rest.textContent = text;
  el.replaceChildren(shown, caret, rest);
  const restore = () => el.replaceChildren(...nodes);
  let stop: Stop = () => {};
  const id = window.setTimeout(() => {
    stop = animate((t) => {
      const n = Math.min(Math.floor((t / ms) * text.length), text.length);
      shown.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      if (n === text.length) restore();
      return n === text.length;
    });
  }, delay);
  return () => { clearTimeout(id); stop(); restore(); };
}

export default function Motion() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const first = useRef(true);

  // Smooth scrolling lives for the whole visit and follows the site setting.
  useEffect(() => {
    if (reduced()) return;
    gsap.ticker.lagSmoothing(500, 33);
    const tick = (t: number) => lenis.current?.raf(t * 1000);
    const apply = () => {
      lenis.current?.destroy();
      lenis.current = null;
      if (!load("smooth")) return;
      lenis.current = new Lenis({ anchors: true, duration: 0.8, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
      lenis.current.on("scroll", ScrollTrigger.update);
    };
    const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.current?.stop() : lenis.current?.start());
    apply();
    gsap.ticker.add(tick);
    addEventListener("site:lock", lock);
    addEventListener("site:settings", apply);
    return () => {
      gsap.ticker.remove(tick);
      removeEventListener("site:lock", lock);
      removeEventListener("site:settings", apply);
      lenis.current?.destroy();
    };
  }, []);

  // Everything tied to one page is rebuilt when the route changes.
  useLayout(() => {
    if (reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    // Drop leftover momentum so the previous page's scroll doesn't carry over.
    lenis.current?.stop();
    lenis.current?.start();
    // On the first visit, wait for the loading screen to start lifting.
    const boot = first.current && !document.documentElement.classList.contains("booted") ? 1.3 : 0;
    const stops: Stop[] = [];
    const all = <T extends HTMLElement>(q: string) => [...document.querySelectorAll<T>(q)];
    const later = (ms: number, run: () => Stop | void) => { const id = window.setTimeout(() => { const s = run(); if (s) stops.push(s); }, ms); stops.push(() => clearTimeout(id)); };

    const ctx = gsap.context(() => {
      gsap.from("[data-head]", { opacity: 0, y: 15, duration: 0.6, ease: OUT, stagger: 0.08, delay: boot + 0.12, clearProps: "transform,opacity" });
      gsap.from("[data-intro]", { opacity: 0, y: 20, duration: 0.6, ease: OUT, stagger: 0.08, delay: boot + 0.12, clearProps: "transform,opacity" });
      all("[data-reveal]").forEach((el) => gsap.from(el, { opacity: 0, y: 30, duration: 0.6, ease: OUT, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
      all(".dots i").forEach((el) => gsap.to(el, { yPercent: -15, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1.5 } }));

      // Career timeline: the line draws with the scroll, then each entry, its lines and its node arrive.
      const log = document.querySelector(".commits");
      if (log) {
        gsap.fromTo(".commits__line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: log, start: "top 80%", end: "bottom 60%", scrub: 0.5 } });
        all(".commits > li").forEach((li) => {
          const rows = li.querySelectorAll(".diff li");
          gsap.set(rows, { opacity: 0, x: -8 });
          gsap.from(li, { opacity: 0, y: 20, duration: 0.6, ease: OUT, scrollTrigger: { trigger: li, start: "top 85%", once: true }, onComplete: () => { gsap.to(rows, { opacity: 1, x: 0, duration: 0.32, ease: OUT, stagger: 0.06 }); } });
          ScrollTrigger.create({ trigger: li, start: "top 75%", once: true, onEnter: () => li.querySelector(".glyph")?.dispatchEvent(new Event("glyph:on")) });
        });
      }

      if (!document.querySelector(".hero")) return;
      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }, defaults: { ease: "none", duration: 1 } })
        .to(".hero__content", { yPercent: -15 }, 0)
        .to(".hero__visual", { yPercent: -8 }, 0)
        .to(".hero__chevron", { opacity: 0, y: -10, duration: 0.15 }, 0);
      gsap.fromTo(".hero__visual img", { scale: 1.05 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      const glitch = gsap.timeline({ paused: true }).to(".hero", { skewX: 0.4, x: 2, duration: 0.04, ease: "none" }).to(".hero", { skewX: -0.25, x: -1, duration: 0.04, ease: "none" }).to(".hero", { skewX: 0, x: 0, duration: 0.06, ease: OUT, clearProps: "transform" });
      ScrollTrigger.create({ trigger: ".hero", start: "5% top", once: true, onEnter: () => glitch.play() });
      // Each section's content recedes as the next one arrives.
      all(".home > .section:not(.cta) > .container").forEach((box) =>
        gsap.to(box, { yPercent: -12, opacity: 0.5, scale: 0.98, ease: "none", scrollTrigger: { trigger: box.parentElement, start: "bottom 70%", end: "bottom 10%", scrub: 1.5 } }),
      );
    });

    // Scanlines light up while they cross the middle of the screen.
    const scan = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle("is-active", e.isIntersecting)), { rootMargin: "-20% 0px" });
    all(".scanline").forEach((el) => scan.observe(el));
    stops.push(() => scan.disconnect());

    all("[data-scramble]").forEach((el) => {
      const text = el.textContent!;
      later(boot * 1000 + Number(el.dataset.scramble || 200), () => scramble(el, text));
      stops.push(() => { el.textContent = text; });
    });
    all("[data-type]").forEach((el) => {
      const [delay, ms] = el.dataset.type!.split(",").map(Number);
      stops.push(type(el, boot * 1000 + delay, ms));
    });

    // The hero lines compile; then the name swaps to the GitHub handle on hover and by itself every 6 to 10 seconds.
    const items = all("[data-intro]");
    const name = document.querySelector<HTMLElement>(".hero__name");
    all("[data-compile]").forEach((el) => {
      const text = el.textContent!, bits = el.dataset.compile === "binary";
      later((boot + 0.12 + items.indexOf(el) * 0.08 + 0.32) * 1000, () => compile(el, bits ? SETS.binary : SETS.blocks, bits ? 1000 : 1200));
      stops.push(() => { el.textContent = text; });
    });
    if (name) {
      const main = name.textContent!, alt = name.dataset.alt!;
      let stop: Stop = () => {}, timer = 0, ready = false, over = false;
      const show = (text: string, done?: Stop) => { stop(); clearTimeout(timer); stop = morph(name, text, done); };
      const loop = () => { timer = window.setTimeout(() => show(alt, () => { timer = window.setTimeout(() => show(main, loop), 2500); }), 6000 + Math.random() * 4000); };
      const enter = () => { over = true; if (ready) show(alt); };
      const leave = () => { over = false; if (ready) show(main, loop); };
      later((boot + 2.3) * 1000, () => { ready = true; if (over) show(alt); else loop(); });
      name.addEventListener("mouseenter", enter);
      name.addEventListener("mouseleave", leave);
      stops.push(() => { clearTimeout(timer); stop(); name.textContent = main; name.removeEventListener("mouseenter", enter); name.removeEventListener("mouseleave", leave); });
    }

    // Buttons lean toward the pointer.
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const listen = new AbortController();
      all("#main .btn").forEach((el) => {
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
          const pull = 0.3 * Math.max(0, 1 - Math.hypot(dx, dy) / (0.8 * Math.max(r.width, r.height)));
          el.style.translate = `${dx * pull}px ${dy * pull}px`;
        }, { signal: listen.signal });
        el.addEventListener("mouseleave", () => { el.style.translate = ""; }, { signal: listen.signal });
      });
      stops.push(() => listen.abort());
    }

    first.current = false;
    // Late images and fonts change section positions.
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(document.getElementById("main")!);
    return () => { ro.disconnect(); stops.forEach((s) => s()); ctx.revert(); };
  }, [path]);
  return null;
}
