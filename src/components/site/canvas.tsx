"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLUE, GREEN, INK, ORANGE, SKY, any, between, clamp, inOutCubic, inOutQuad, outCubic, phases, still, useLoop, type Setup } from "./loop";

const MONO = '"JetBrains Mono", monospace';
const Bg = ({ setup, className = "", interval = 33 }: { setup: Setup; className?: string; interval?: number }) => <canvas ref={useLoop(setup, interval)} className={`bg ${className}`} aria-hidden />;

// ---------- Hero: falling characters in three depths ----------
const RAIN = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓ0123456789@#$%&*+=";
const WORDS = ["HATEM", "TEMOO", "DOTNET", "CSHARP", "SIGNALR", "RABBITMQ", "200 OK", "404", "500", "CAIRO", "EGYPT", "ERPNEXT", "SQL", "SCROLL", "HIRE ME"];
const DEPTHS = [{ size: 16, alpha: 0.45, speed: 0.5 }, { size: 21, alpha: 0.75, speed: 0.8 }, { size: 30, alpha: 1, speed: 1.1 }];
const rain: Setup = (ctx, w, h) => {
  const GAP = 22;
  const make = (first: boolean) => {
    const r = Math.random(), depth = DEPTHS[r < 0.25 ? 0 : r < 0.7 ? 1 : 2];
    const word = Math.random() < 0.25 ? any(WORDS) : "";
    return { ...depth, word, i: 0, acc: 0, chars: [] as string[], len: word ? word.length + 2 + ((Math.random() * 4) | 0) : 5 + ((Math.random() * 23) | 0), v: between(0.3, 1.2) * 0.4 * depth.speed, wait: first ? 0 : between(4, 30), head: first ? -((Math.random() * h * 2) / depth.size | 0) : -1 };
  };
  const cols = Array.from({ length: Math.floor(w / GAP) }, () => make(true));
  return () => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = `rgb(${INK})`;
    cols.forEach((s, c) => {
      if (s.wait > 0) { s.wait--; return; }
      for (s.acc += s.v; s.acc >= 1; s.acc--) {
        s.head++;
        s.chars.unshift(s.i < s.word.length ? s.word[s.i++] : any([...RAIN]));
        s.chars.length = Math.min(s.chars.length, s.len);
      }
      ctx.font = `${s.size}px ${MONO}`;
      s.chars.forEach((ch, k) => {
        const y = (s.head - k) * s.size, a = s.alpha * 0.82 ** k;
        if (y < 0 || y >= h || a < 0.03) return;
        ctx.globalAlpha = a;
        ctx.fillText(ch, (c + 0.5) * GAP, y);
      });
      if ((s.head - s.len) * s.size > h) cols[c] = make(false);
    });
    ctx.globalAlpha = 1;
  };
};
export const DataRain = () => <Bg setup={rain} className="bg--rain" />;

// ---------- A minesweeper that plays itself ----------
const mines: Setup = (ctx, w, h) => {
  const S = 48, cols = Math.ceil(w / S), rows = Math.ceil(h / S), n = cols * rows;
  let mine: boolean[], open: boolean[], flips: Map<number, number>, state: "play" | "blink" | "all" | "wait" | "sweep", t = 0, next = 1500, hit = -1;
  const around = (i: number) => {
    const x = i % cols, y = (i / cols) | 0, out: number[] = [];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++)
      if ((dx || dy) && x + dx >= 0 && y + dy >= 0 && x + dx < cols && y + dy < rows) out.push((y + dy) * cols + x + dx);
    return out;
  };
  let near: number[];
  const deal = () => { mine = Array.from({ length: n }, () => Math.random() < 0.15); near = mine.map((_, i) => around(i).filter((j) => mine[j]).length); };
  const reset = () => { deal(); open = Array(n).fill(false); flips = new Map(); state = "play"; t = 0; next = 1500; hit = -1; };
  const reveal = (from: number) => {
    const queue = [from];
    while (queue.length) {
      const c = queue.pop()!;
      if (open[c] || mine[c]) continue;
      open[c] = true;
      if (!near[c]) queue.push(...around(c));
    }
  };
  reset();
  const paint = (i: number, shown: boolean, isMine: boolean, lit: boolean, squash = 1) => {
    const x = (i % cols) * S, y = ((i / cols) | 0) * S, W = (S - 1) * squash;
    ctx.fillStyle = shown ? (isMine ? `rgba(${ORANGE},${lit ? 0.9 : 0.3})` : `rgba(${INK},.42)`) : `rgba(${INK},.1)`;
    ctx.fillRect(x + (S - 1 - W) / 2, y, W, S - 1);
    if (!shown || squash < 0.5 || (!isMine && !near[i])) return;
    ctx.fillStyle = isMine ? (lit ? "#fff" : `rgba(${ORANGE},.9)`) : `rgba(${INK},${Math.min(0.35 + near[i] * 0.12, 0.8)})`;
    ctx.fillText(isMine ? "*" : String(near[i]), x + S / 2, y + S / 2);
  };
  return (_, dt) => {
    t += dt;
    if (state === "play" && t > next) {
      next = t + between(400, 900);
      const closed = open.flatMap((o, i) => (o ? [] : [i]));
      const safe = closed.filter((i) => !mine[i]);
      // The first move is always safe; after that it gambles.
      const pick = open.some(Boolean) ? any(closed) : safe.find((i) => !near[i] && Math.random() < 0.05) ?? any(safe);
      if (!safe.length) { state = "wait"; t = 0; }
      else if (mine[pick]) { hit = pick; state = "blink"; t = 0; }
      else reveal(pick);
    } else if (state === "blink" && t > 900) { state = "all"; t = 0; }
    else if (state === "all" && t > 600) { state = "wait"; t = 0; }
    else if (state === "wait" && t > 2000) { state = "sweep"; t = 0; for (let i = 0; i < n; i++) flips.set(i, (cols - 1 - (i % cols) + ((i / cols) | 0)) * 35); }
    else if (state === "sweep" && t > (cols + rows) * 35 + 400) reset();

    ctx.clearRect(0, 0, w, h);
    ctx.font = `600 18px ${MONO}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const on = ((t / 150) | 0) % 2 === 0;
    for (let i = 0; i < n; i++) {
      const boom = mine[i] && (i === hit ? state !== "play" : hit >= 0 && (state === "all" || state === "wait" || state === "sweep"));
      const lit = (state === "blink" && i === hit && on) || (state === "all" && on);
      if (state === "sweep") {
        const p = clamp((t - flips.get(i)!) / 400);
        paint(i, p < 0.5 && (open[i] || boom), boom, false, Math.abs(1 - 2 * p));
      } else paint(i, open[i] || boom, boom, lit);
    }
  };
};
export const Minesweeper = () => <Bg setup={mines} className="bg--mines" />;

// ---------- Footer: light cycles that never cross a trail ----------
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;
type Rider = { id: number; x: number; y: number; d: number; ms: number; acc: number; color: string; a: number; pts: [number, number][]; dead: number; turn: number };
const tron: Setup = (ctx, w, h) => {
  const G = 90, C = 3, cols = Math.ceil(w / C), rows = Math.ceil(h / C);
  const taken = new Int16Array(cols * rows).fill(-1);
  const colors = ["74,127,247", "226,83,39", "46,184,114", "152,78,220"];
  let riders: Rider[] = [], sparks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [], ids = 0, spawnIn = 1200;
  const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows;
  const blocked = (x: number, y: number, d: number, far: number) => {
    for (let k = 1; k <= far; k++) {
      const a = x + DIRS[d][0] * k, b = y + DIRS[d][1] * k;
      if (a < 1 || b < 1 || a >= cols - 1 || b >= rows - 1 || taken[b * cols + a] !== -1) return true;
    }
    return false;
  };
  const steer = (r: Rider) => {
    const sides = Math.random() < 0.5 ? [1, 3] : [3, 1];
    for (const s of sides) if (!blocked(r.x, r.y, (r.d + s) % 4, 17)) { r.d = (r.d + s) % 4; r.pts.push([r.x, r.y]); return; }
  };
  const add = (x: number, y: number, d: number, speed: number, color: string, a: number) => riders.push({ id: ids++, x, y, d, ms: (C / speed) * 33, acc: 0, color, a, pts: [[x, y]], dead: 0, turn: between(80, 240) });
  const spawn = () => {
    if (riders.filter((r) => !r.dead).length >= 10) return;
    const d = (Math.random() * 4) | 0, r = Math.random(), color = colors[r < 0.35 ? 0 : r < 0.63 ? 1 : r < 0.83 ? 2 : 3];
    const x = d === 1 ? -1 : d === 3 ? cols : (between(4, cols - 4) | 0), y = d === 2 ? -1 : d === 0 ? rows : (between(4, rows - 4) | 0), speed = between(0.8, 2.2);
    add(x, y, d, speed, color, between(0.5, 0.85));
    // A quarter of them ride as a pair.
    if (Math.random() < 0.25) { const o = 5 + ((Math.random() * 4) | 0); add(d % 2 ? x : x + o, d % 2 ? y + o : y, d, speed * between(0.85, 1.15), color, between(0.4, 0.7)); }
  };
  for (let i = 0; i < 5; i++) spawn();
  return (now, dt) => {
    if ((spawnIn -= dt) < 0) { spawn(); spawnIn = between(1200, 3000); }
    for (const r of riders) {
      if (r.dead) continue;
      for (r.acc += dt; r.acc >= r.ms && !r.dead; r.acc -= r.ms) {
        if (blocked(r.x, r.y, r.d, 12) && inside(r.x, r.y)) steer(r);
        else if (--r.turn <= 0) { r.turn = between(120, 320); if (Math.random() < 0.3) steer(r); }
        const x = r.x + DIRS[r.d][0], y = r.y + DIRS[r.d][1];
        if (x < -13 || y < -13 || x > cols + 13 || y > rows + 13 || (inside(x, y) && taken[y * cols + x] !== -1)) {
          r.dead = now || 1;
          r.pts.push([r.x, r.y]);
          for (let k = 0; k < 10; k++) { const a = Math.random() * 6.3, v = between(0.5, 2.5); sparks.push({ x: r.x * C, y: r.y * C, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: r.color }); }
        } else {
          if (inside(r.x, r.y)) taken[r.y * cols + r.x] = r.id;
          r.x = x;
          r.y = y;
        }
      }
    }
    riders = riders.filter((r) => {
      if (!r.dead || now - r.dead < 3000) return true;
      for (let i = 0; i < taken.length; i++) if (taken[i] === r.id) taken[i] = -1;
      return false;
    });

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = `rgba(${INK},.08)`;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += G) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y <= h; y += G) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    ctx.lineCap = ctx.lineJoin = "round";
    const at = (v: number) => v * C + C / 2;
    for (const r of riders) {
      const a = r.a * (r.dead ? clamp(1 - (now - r.dead) / 3000) : 1);
      const k = r.dead ? 0 : r.acc / r.ms, hx = at(r.x + DIRS[r.d][0] * k), hy = at(r.y + DIRS[r.d][1] * k);
      ctx.beginPath();
      r.pts.forEach(([x, y], i) => (i ? ctx.lineTo(at(x), at(y)) : ctx.moveTo(at(x), at(y))));
      if (!r.dead) ctx.lineTo(hx, hy);
      for (const [width, alpha] of [[4.2, 0.12], [1.2, 0.7]]) { ctx.lineWidth = width; ctx.strokeStyle = `rgba(${r.color},${a * alpha})`; ctx.stroke(); }
      if (!r.dead) for (const [radius, alpha] of [[5, 0.15], [3, 0.35], [1.5, 0.95]]) { ctx.fillStyle = `rgba(${r.color},${alpha})`; ctx.beginPath(); ctx.arc(hx, hy, radius, 0, 7); ctx.fill(); }
    }
    sparks = sparks.filter((s) => (s.life -= 0.025) > 0);
    for (const s of sparks) { s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; ctx.fillStyle = `rgba(${s.color},${s.life * 0.6})`; ctx.fillRect(s.x - 0.75, s.y - 0.75, 1.5, 1.5); }
  };
};
export const TronGrid = () => <Bg setup={tron} className="bg--tron" />;

// ---------- Portrait: ASCII wipes to the photo behind a glowing bar, then peeks back under the pointer ----------
type RevealProps = { src: string; alt: string; className?: string; seconds?: number; delay?: number; onScroll?: boolean; peek?: boolean };
export function AsciiReveal({ src, alt, className = "portrait", seconds = 2.5, delay = 0.6, onScroll = false, peek = true }: RevealProps) {
  const box = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, canvas = art.current!, trail = bar.current!;
    const photo = el.querySelector("img")!;
    let tl: gsap.core.Timeline | undefined, trigger: ScrollTrigger | undefined, done = false, gone = false;

    const paint = () => {
      const w = el.clientWidth, h = el.clientHeight, ctx = canvas.getContext("2d")!;
      const cw = 6, ch = 9, cols = Math.ceil(w / cw), rows = Math.ceil(h / ch);
      const tmp = document.createElement("canvas");
      tmp.width = cols;
      tmp.height = rows;
      const t = tmp.getContext("2d", { willReadFrequently: true })!;
      t.fillStyle = "#fff";
      t.fillRect(0, 0, cols, rows);
      // Same crop as object-fit: cover, anchored to the bottom.
      const scale = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
      const dw = photo.naturalWidth * scale, dh = photo.naturalHeight * scale;
      t.drawImage(photo, (w - dw) / 2 / cw, (h - dh) / ch, dw / cw, dh / ch);
      const px = t.getImageData(0, 0, cols, rows).data;
      canvas.width = w * 2;
      canvas.height = h * 2;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.fillStyle = "#f4f4f4";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${INK})`;
      ctx.font = `600 9px ${MONO}`;
      const ramp = "@#%&8$*+=-:. ";
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const lum = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) / 255;
        ctx.fillText(ramp[Math.min(ramp.length - 1, (lum * ramp.length) | 0)], x * cw, y * ch + 8);
      }
    };

    const start = () => {
      if (gone) return;
      if (still()) { canvas.style.display = trail.style.display = "none"; return; }
      paint();
      const h = el.clientHeight, sweep = { duration: seconds, ease: "circ.inOut" }, glitch = seconds * 0.85;
      tl = gsap.timeline({ paused: true, delay, onComplete: () => { done = true; trail.style.display = "none"; canvas.style.clipPath = "circle(0px)"; } });
      tl.fromTo(canvas, { clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: `inset(0px 0px ${h}px 0px)`, ...sweep }, 0)
        .fromTo(photo, { clipPath: `inset(${h}px 0px 0px 0px)` }, { clipPath: "inset(0px 0px 0px 0px)", ...sweep }, 0)
        .fromTo(trail, { y: h }, { y: -30, ...sweep }, 0)
        .fromTo(trail, { "--ca": "1px" }, { "--ca": "4px", duration: seconds / 2, ease: "power2.in" }, 0)
        .to(trail, { "--ca": "1px", duration: seconds / 2, ease: "power2.out" }, seconds / 2)
        .to(el, { skewX: 1.5, x: 3, duration: 0.04, ease: "none" }, glitch)
        .to(el, { skewX: -0.8, x: -2, duration: 0.04, ease: "none" }, glitch + 0.04)
        .to(el, { skewX: 0, x: 0, duration: 0.03, ease: "power2.out" }, glitch + 0.08)
        .to(photo, { filter: "hue-rotate(15deg)", duration: 0.05, ease: "none" }, glitch)
        .to(photo, { filter: "hue-rotate(0deg)", duration: 0.05, ease: "none", clearProps: "filter" }, glitch + 0.05);
      if (onScroll) { gsap.registerPlugin(ScrollTrigger); trigger = ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl?.play() }); }
      else tl.play();
    };
    if (photo.complete) start();
    else photo.addEventListener("load", start, { once: true });

    // The peek hole grows in, trails the pointer slightly, and shrinks away.
    const hole = { r: 0 };
    let mx = 0, my = 0, x = 0, y = 0, open = false;
    const follow = () => { x += (mx - x) * 0.12; y += (my - y) * 0.12; canvas.style.clipPath = `circle(${hole.r}px at ${x}px ${y}px)`; };
    const track = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const move = (e: PointerEvent) => {
      if (!done || !peek || e.pointerType === "touch") return;
      track(e);
      if (open) return;
      open = true;
      x = mx;
      y = my;
      gsap.ticker.add(follow);
      gsap.to(hole, { r: 35, duration: 0.32, ease: "power4.out", overwrite: true });
    };
    const leave = () => {
      if (!open) return;
      open = false;
      gsap.to(hole, { r: 0, duration: 0.2, ease: "power4.out", overwrite: true, onComplete: () => gsap.ticker.remove(follow) });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      gone = true;
      tl?.kill();
      trigger?.kill();
      gsap.killTweensOf(hole);
      gsap.ticker.remove(follow);
      photo.removeEventListener("load", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [seconds, delay, onScroll, peek]);
  return (
    <div ref={box} className={`reveal ${className}`}>
      <img src={src} alt={alt} />
      <canvas ref={art} aria-hidden />
      <div ref={bar} className="reveal__bar" aria-hidden />
    </div>
  );
}

// ---------- Conway's game of life; cells fade between states ----------
const life: Setup = (ctx, w, h) => {
  const S = 9, cols = Math.floor(w / S), rows = Math.floor(h / S), n = cols * rows;
  const seed = () => Uint8Array.from({ length: n }, () => (Math.random() < 0.25 ? 1 : 0));
  let cells = seed(), t = 0, gen = 0, same = 0, count = 0, fade = 1, dying = false;
  const glow = Float32Array.from(cells);
  const step = () => {
    const out = new Uint8Array(n);
    let alive = 0;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      let k = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++)
        if (dx || dy) k += cells[((y + dy + rows) % rows) * cols + ((x + dx + cols) % cols)];
      const i = y * cols + x;
      alive += out[i] = +(k === 3 || (k === 2 && !!cells[i]));
    }
    cells = out;
    same = alive === count ? same + 1 : 0;
    count = alive;
    if (++gen > 300 || same > 12) dying = true;
  };
  return (_, dt) => {
    if ((t += dt) >= 280) { t = 0; if (!dying) step(); }
    fade = dying ? fade - dt / 320 : Math.min(1, fade + dt / 600);
    if (fade <= 0) { fade = 0; dying = false; cells = seed(); glow.set(cells); gen = same = 0; }
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      glow[i] += (cells[i] - glow[i]) * 0.15;
      ctx.fillStyle = `rgba(${INK},${(0.03 + glow[i] * 0.19) * fade})`;
      ctx.fillRect((i % cols) * S, ((i / cols) | 0) * S, S - 1, S - 1);
    }
  };
};
export const GameOfLife = () => <Bg setup={life} />;

// ---------- Contribution graph that twinkles, with a wave from the top right now and then ----------
const contributions: Setup = (ctx, w, h) => {
  const S = 24, cols = Math.ceil(w / S), rows = Math.ceil(h / S), SHADE = [0.04, 0.1, 0.18, 0.28, 0.4];
  const x0 = (w - cols * S + 4) / 2, y0 = (h - rows * S + 4) / 2;
  const level = () => { const r = Math.random(); return r < 0.4 ? 0 : r < 0.65 ? 1 : r < 0.82 ? 2 : r < 0.94 ? 3 : 4; };
  const cells = Array.from({ length: cols * rows }, () => { const to = level(); return { to, base: to, a: SHADE[to] }; });
  let t = 0, cycle = 0, wave = -1;
  return (_, dt) => {
    t += dt;
    if (wave >= 0) {
      const before = wave / 45, after = (wave += dt) / 45;
      cells.forEach((c, i) => {
        const d = cols - 1 - (i % cols) + ((i / cols) | 0);
        if (d >= before && d < after) c.to = 4;
        else if (d + 6 >= before && d + 6 < after) c.to = c.base = level();
      });
      if (after > cols + rows + 8) { wave = -1; t = -2000; }
    } else if (t > 800) {
      t = 0;
      for (const c of cells) { const r = Math.random(); if (r < 0.02) c.to = Math.min(4, c.to + 1 + ((Math.random() * 2) | 0)); else if (r < 0.1 && c.to > c.base) c.to--; else if (r < 0.1 && c.to) c.base = c.to = c.to - 1; else if (r > 0.96) c.base = c.to = level(); }
      if (++cycle % 15 === 0) wave = 0;
    }
    ctx.clearRect(0, 0, w, h);
    cells.forEach((c, i) => {
      c.a += (SHADE[c.to] - c.a) * Math.min(1, dt / 180);
      ctx.fillStyle = `rgba(${INK},${c.a * 0.3})`;
      ctx.beginPath();
      ctx.roundRect(x0 + (i % cols) * S, y0 + ((i / cols) | 0) * S, 20, 20, 3);
      ctx.fill();
    });
  };
};
export const ContributionGrid = () => <Bg setup={contributions} className="bg--edges" />;

// ---------- "Who this is for": mixed dots drift, then sort themselves into two camps ----------
const particles: Setup = (ctx, w, h) => {
  const small = w < 768, n = Math.round(small ? between(60, 80) : w < 1200 ? between(80, 100) : between(120, 150));
  const make = () => Array.from({ length: n }, (_, i) => {
    const yes = i % 2 === 0;
    const near = (from: number, size: number) => between(from + size * 0.06, from + size * 0.94);
    return { yes, r: between(3, 5), x: near(0, w), y: near(0, h), tx: small ? near(0, w) : near(yes ? 0 : w * 0.55, w * 0.45), ty: small ? near(yes ? 0 : h * 0.55, h * 0.45) : near(0, h), wait: Math.random() * 0.3, a: Math.random() * 6.3, drift: between(1, 3) };
  });
  let dots = make();
  const phase = phases([["mix", 1500], ["sort", 4000], ["hold", 2500], ["out", 500], ["in", 500]], (k) => { if (k === "in") dots = make(); });
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join();
  return (now, dt) => {
    const [k, p] = phase(dt), alpha = k === "out" ? 1 - p : k === "in" ? p : 1;
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      const own = k === "sort" ? clamp((p - d.wait) / (1 - 0.3)) : k === "hold" || k === "out" ? 1 : 0;
      const go = inOutCubic(own), tint = clamp((own - 0.35) / 0.65);
      const x = d.x + (d.tx - d.x) * go + Math.sin(now / 1100 + d.a) * d.drift, y = d.y + (d.ty - d.y) * go + Math.cos(now / 1300 + d.a) * d.drift;
      ctx.fillStyle = `rgba(${mix([25, 24, 24], d.yes ? [34, 197, 94] : [226, 83, 39], tint)},${alpha * 0.33})`;
      ctx.beginPath();
      ctx.arc(x, y, d.r, 0, 7);
      ctx.fill();
    }
  };
};
export const Particles = () => <Bg setup={particles} className="bg--edges" />;

// ---------- One showcase per service ----------
// Scattered blocks settle into a structure, hold, and drift apart again.
const cascade: Setup = (ctx, w, h) => {
  const cols = w < 768 ? 4 : 6, rows = 4, GAP = w < 768 ? 8 : 12, x0 = w * 0.15, y0 = h * 0.15, cw = (w * 0.7) / cols, ch = (h * 0.7) / rows;
  const blocks = Array.from({ length: cols * rows }, (_, i) => ({ x: 0, y: 0, turn: 0, scale: 1, a: between(0.15, 0.4), wait: Math.random() * 0.35, gx: x0 + ((i % cols) + 0.5) * cw, gy: y0 + (((i / cols) | 0) + 0.5) * ch }));
  const scatter = () => blocks.forEach((b) => { b.x = between(0.03, 0.97) * w; b.y = between(0.06, 0.94) * h; b.turn = between(-0.5, 0.5); b.scale = between(0.45, 0.9); });
  scatter();
  const phase = phases([["gather", 4000], ["hold", 2500], ["part", 3000], ["rest", 1500]], (k) => { if (k === "part") scatter(); });
  return (now, dt) => {
    const [k, p] = phase(dt), t = k === "gather" ? p : k === "hold" ? 1 : k === "part" ? 1 - p : 0;
    ctx.clearRect(0, 0, w, h);
    const frame = clamp((t - 0.85) / 0.15);
    if (frame) { ctx.strokeStyle = `rgba(${BLUE},${0.3 * frame})`; ctx.lineWidth = 1; ctx.strokeRect(x0 - 8, y0 - 8, w * 0.7 + 16, h * 0.7 + 16); }
    blocks.forEach((b, i) => {
      const go = inOutQuad(clamp((t - b.wait) / (1 - 0.35)));
      const sway = (1 - go) * 6;
      ctx.save();
      ctx.translate(b.x + (b.gx - b.x) * go + Math.sin(now / 1500 + i) * sway, b.y + (b.gy - b.y) * go + Math.cos(now / 1700 + i) * sway);
      ctx.rotate(b.turn * (1 - go));
      ctx.scale(b.scale + (1 - b.scale) * go, b.scale + (1 - b.scale) * go);
      const a = b.a * (0.3 + 0.7 * go), W = cw - GAP, H = ch - GAP;
      ctx.fillStyle = `rgba(${BLUE},${a})`;
      ctx.strokeStyle = `rgba(${BLUE},${a * 1.4})`;
      ctx.fillRect(-W / 2, -H / 2, W, H);
      ctx.strokeRect(-W / 2, -H / 2, W, H);
      ctx.restore();
    });
  };
};

// Lines of code type themselves on the right, then a wireframe grid is drawn and filled.
const build: Setup = (ctx, w, h) => {
  const small = w < 768, cols = small ? 3 : 5, rows = 3, mx = w * 0.12, my = h * 0.12, cw = (w - mx * 2) / cols, ch = (h - my * 2) / rows;
  const deal = () => ({
    code: Array.from({ length: Math.floor((h - my * 2) / 22) }, () => ({ indent: ((Math.random() * 4) | 0) * 18, parts: Array.from({ length: 1 + ((Math.random() * 3) | 0) }, () => between(24, 90)) })),
    cells: Array.from({ length: cols * rows }, () => ({ kind: (Math.random() * 3) | 0, a: between(0.12, 0.32), at: Math.random() * 0.75 })),
  });
  let { code, cells } = deal();
  const phase = phases([["codeIn", 600], ["type", 3500], ["codeOut", 600], ["gap", 400], ["grid", 2000], ["fill", 2000], ["hold", 2500], ["out", 600], ["rest", 400]], (k) => { if (k === "codeIn") ({ code, cells } = deal()); });
  return (now, dt) => {
    const [k, p, t] = phase(dt);
    ctx.clearRect(0, 0, w, h);
    if (k === "codeIn" || k === "type" || k === "codeOut") {
      const left = w * (small ? 0.35 : 0.6), max = w * 0.35, typed = (k === "codeIn" ? t : k === "type" ? 600 + t : 1e6) / 4100, alpha = k === "codeOut" ? 1 - p : k === "codeIn" ? p : 1;
      const total = typed * 1.1 * code.length;
      code.forEach((line, i) => {
        const own = clamp(total - i);
        if (!own) return;
        let x = left + line.indent;
        const len = line.parts.reduce((a, b) => a + b + 8, 0), end = Math.min(len * own, max - line.indent), from = x;
        ctx.fillStyle = `rgba(${INK},${0.12 * alpha})`;
        for (const part of line.parts) { const W = Math.min(part, from + end - x); if (W > 0) ctx.fillRect(x, my + i * 22, W, 8); x += part + 8; }
        if (own < 1 || (i === code.length - 1 && ((now / 400) | 0) % 2)) { ctx.fillStyle = `rgba(${ORANGE},${0.7 * alpha})`; ctx.fillRect(from + end + 3, my + i * 22 - 2, 2, 12); }
      });
      return;
    }
    if (k === "gap" || k === "rest") return;
    const alpha = k === "out" ? 1 - p : 1, lines = k === "grid" ? p : 1, fill = k === "grid" ? 0 : k === "fill" ? p : 1;
    ctx.strokeStyle = `rgba(${ORANGE},${0.3 * alpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const count = cols + rows + 2;
    for (let i = 0; i < count; i++) {
      const own = inOutQuad(clamp((lines - (i / count) * 0.6) / 0.4));
      if (!own) continue;
      if (i <= cols) { ctx.moveTo(mx + i * cw, my); ctx.lineTo(mx + i * cw, my + ch * rows * own); }
      else { const y = my + (i - cols - 1) * ch; ctx.moveTo(mx, y); ctx.lineTo(mx + cw * cols * own, y); }
    }
    ctx.stroke();
    cells.forEach((c, i) => {
      const own = outCubic(clamp((fill - c.at) / 0.25));
      if (!own) return;
      const x = mx + ((i % cols) + 0.5) * cw, y = my + (((i / cols) | 0) + 0.5) * ch, W = (cw - 20) * own, H = (ch - 20) * own;
      ctx.fillStyle = ctx.strokeStyle = `rgba(${ORANGE},${c.a * alpha * own})`;
      if (c.kind === 0) ctx.fillRect(x - W / 2, y - H / 2, W, H);
      else if (c.kind === 1) { ctx.beginPath(); ctx.arc(x, y, Math.min(W, H) * 0.4, 0, 7); ctx.fill(); }
      else [1, 0.7, 0.45].forEach((l, j) => ctx.fillRect(x - (cw - 20) / 2 + 8, y + (j - 1) * 16 - 3, (cw - 36) * l * own, 6));
    });
  };
};

// A small endless runner that plays itself.
type Block = { kind: "tri" | "box" | "bar" | "air"; x: number; w: number; h: number };
const runner: Setup = (ctx, w, h) => {
  const ground = h * 0.7, size = Math.max(16, Math.min(24, w * 0.02)), me = w * 0.15, speed = Math.max(2.5, w * 0.005);
  let y = 0, v = 0, wait = 40, dist = 0, duck = 0, blocks: Block[] = [{ kind: "box", x: w * 0.55, w: size, h: size }, { kind: "tri", x: w * 0.9, w: size, h: size }], dust: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
  const frame = () => {
    dist += speed;
    if (--wait <= 0) {
      wait = between(80, 150);
      const kind = any(["tri", "box", "bar", "air"] as const);
      blocks.push({ kind, x: w + 40, w: kind === "bar" ? size * 0.45 : size * between(0.8, 1.2), h: kind === "bar" ? size * 1.5 : size * between(0.7, 1.1) });
    }
    blocks = blocks.filter((b) => (b.x -= speed) > -60);
    const next = blocks.find((b) => b.x + b.w > me);
    const gap = next ? next.x - me - size : 1e9;
    duck += ((next?.kind === "air" && gap < size * 1.5 ? 1 : 0) - duck) * 0.25;
    if (next && next.kind !== "air" && y === 0 && gap < speed * 12) v = size * 0.38;
    if (y > 0 || v > 0) {
      y += v;
      v -= 0.55;
      if (y <= 0) { y = v = 0; for (let i = 0; i < 6; i++) dust.push({ x: me + size / 2, y: ground, vx: between(-2, 2), vy: between(-1.8, -0.4), life: 1 }); }
    }
    dust = dust.filter((d) => { d.x += d.vx; d.y += d.vy; d.vy += 0.1; return (d.life -= 0.05) > 0; });
  };
  return () => {
    frame();
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${SKY},.3)`;
    ctx.beginPath();
    ctx.moveTo(0, ground);
    ctx.lineTo(w, ground);
    for (let x = 40 - (dist % 40); x < w; x += 40) { ctx.moveTo(x, ground); ctx.lineTo(x, ground + 5); }
    ctx.stroke();
    ctx.fillStyle = `rgba(${SKY},.15)`;
    ctx.strokeStyle = `rgba(${SKY},.45)`;
    for (const b of blocks) {
      const top = b.kind === "air" ? ground - size * 1.7 : ground - b.h;
      ctx.beginPath();
      if (b.kind === "tri") { ctx.moveTo(b.x, ground); ctx.lineTo(b.x + b.w / 2, top); ctx.lineTo(b.x + b.w, ground); ctx.closePath(); }
      else ctx.rect(b.x, top, b.kind === "air" ? b.w * 1.6 : b.w, b.kind === "air" ? size * 0.5 : b.h);
      ctx.fill();
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(me + size / 2, ground - y);
    ctx.scale(1 + duck * 0.25, 1 - duck * 0.45);
    ctx.fillStyle = `rgba(${SKY},.45)`;
    ctx.strokeStyle = `rgba(${SKY},.9)`;
    ctx.translate(0, -size / 2);
    if (y > 0) ctx.rotate(v * -0.03);
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.fillStyle = `rgb(${SKY})`;
    ctx.fillRect(size * 0.12, -size * 0.25, size * 0.2, size * 0.2);
    ctx.restore();
    for (const d of dust) { ctx.fillStyle = `rgba(${SKY},${d.life * 0.5})`; ctx.fillRect(d.x, d.y, 2, 2); }
  };
};

// A network that grows from the middle, one connection at a time.
const network: Setup = (ctx, w, h) => {
  const n = w < 768 ? 15 : 22;
  const grow = () => {
    const nodes: { x: number; y: number; r: number; at: number; links: number[] }[] = [{ x: w / 2, y: h / 2, r: 7, at: 0, links: [] }];
    for (let i = 1; i < n; i++) {
      const spread = 0.25 + 0.75 * (i / n);
      let x = 0, y = 0;
      for (let tries = 0; tries < 40; tries++) {
        const a = Math.random() * 6.3, d = Math.sqrt(between(0.1, 1)) * spread;
        x = w / 2 + Math.cos(a) * d * w * 0.4;
        y = h / 2 + Math.sin(a) * d * h * 0.4;
        if (nodes.every((o) => Math.hypot(o.x - x, o.y - y) > Math.min(w, h) * 0.12)) break;
      }
      const links = nodes.map((o, j) => [Math.hypot(o.x - x, o.y - y), j]).sort((a, b) => a[0] - b[0]).slice(0, Math.random() < 0.5 ? 1 : 2).map((l) => l[1]);
      nodes.push({ x, y, r: between(3, 7), at: i / n, links });
    }
    return nodes;
  };
  let nodes = grow();
  const phase = phases([["grow", 6000], ["hold", 3000], ["out", 600], ["rest", 400], ["in", 800]], (k) => { if (k === "rest") nodes = grow(); });
  return (now, dt) => {
    const [k, p] = phase(dt);
    ctx.clearRect(0, 0, w, h);
    if (k === "rest") return;
    const alpha = k === "out" ? 1 - p : 1, t = k === "grow" ? p : k === "in" ? 0 : 1, first = k === "in" ? p : 1;
    const born = (i: number) => (i ? clamp((t - nodes[i].at) / 0.06) : first);
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${GREEN},${0.35 * alpha})`;
    nodes.forEach((node, i) => {
      const own = outCubic(clamp((t - node.at) / 0.05));
      if (own) for (const j of node.links) { const o = nodes[j]; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x + (node.x - o.x) * own, o.y + (node.y - o.y) * own); ctx.stroke(); }
      const b = born(i);
      if (!b) return;
      const pop = b < 1 ? (b < 0.6 ? (b / 0.6) * 1.4 : 1.4 - ((b - 0.6) / 0.4) * 0.4) : 1 + Math.sin(now / 500 + i) * 0.08;
      for (const [scale, a] of [[2.5, 0.06], [1, 0.35]]) { ctx.fillStyle = `rgba(${GREEN},${a * alpha})`; ctx.beginPath(); ctx.arc(node.x, node.y, node.r * scale * pop, 0, 7); ctx.fill(); }
      ctx.strokeStyle = `rgba(${GREEN},${0.5 * alpha})`;
      ctx.stroke();
      ctx.strokeStyle = `rgba(${GREEN},${0.35 * alpha})`;
    });
  };
};

const showcases = { cascade, build, runner, network };
export const Showcase = ({ kind }: { kind: keyof typeof showcases }) => <Bg setup={showcases[kind]} interval={kind === "runner" ? 25 : 16} />;
