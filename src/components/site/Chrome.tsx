"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { contact, nav } from "@/data/content";

const MARK = "M1 1h6v6h6V1h6v18h-6v-6H7v6H1z";
export const Logo = () => <svg className="logo" viewBox="0 0 20 20" aria-hidden><path d={MARK} fill="currentColor" /></svg>;

// Loading screen, once per visit: the outlined mark fills to 70%, tops up, the outline fades and the cover lifts.
// CSS only, so it can never get stuck; the script skips it for the rest of the session.
const SKIP = `try{sessionStorage.booted?document.documentElement.classList.add("booted"):sessionStorage.booted=1}catch{}`;
export const Boot = () => (
  <><script dangerouslySetInnerHTML={{ __html: SKIP }} /><div className="boot" aria-hidden>
    <svg viewBox="0 0 20 20"><path className="boot__line" d={MARK} fill="none" stroke="currentColor" strokeWidth=".25" /><path className="boot__fill" d={MARK} fill="currentColor" /></svg>
  </div></>
);

type Modal = "" | "menu" | "help" | "settings";
const settings = [
  ["smooth", "Smooth scroll", "Eased scrolling instead of native browser scroll"],
  ["cursor", "Custom cursor", "Dot cursor with a trailing ring"],
  ["fx", "Background animations", "Canvas animations behind the sections"],
] as const;
type Prefs = Record<(typeof settings)[number][0], boolean>;

const shortcuts: [string, [string[], string][]][] = [
  ["Navigation", [[["j"], "Scroll down"], [["k"], "Scroll up"], [["g", "g"], "Go to top"], [["G"], "Go to bottom"]]],
  ["Quick jump", [[["g", "h"], "Go home"], [["g", "a"], "Go to about"], [["g", "p"], "Go to work"], [["g", "s"], "Go to services"], [["g", "w"], "Go to writing"], [["g", "c"], "Go to contact"]]],
  ["General", [[["?"], "Show this help"], [["g", ","], "Site settings"], [["Esc"], "Close overlays"]]],
];
const jumps: Record<string, string> = { h: "/", a: "/about", p: "/portfolio", s: "/services", w: "/articles", c: "/contact" };

export const load = (k: string) => { try { return localStorage.getItem(k) !== "0"; } catch { return true; } };
export const openSettings = () => dispatchEvent(new Event("site:open-settings"));

export default function Chrome({ lastPush }: { lastPush: string | null }) {
  const path = usePathname();
  const router = useRouter();
  const [modal, setModal] = useState<Modal>("");
  const [section, setSection] = useState("");
  const [hint, setHint] = useState("");
  const [pct, setPct] = useState(0);
  const [mode, setMode] = useState("VISITOR");
  const [run, setRun] = useState("");
  const [far, setFar] = useState(false);
  const [time, setTime] = useState("--:--");
  const [prefs, setPrefs] = useState<Prefs>({ smooth: true, cursor: true, fx: true });
  const [draft, setDraft] = useState(prefs);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => { setPrefs({ smooth: load("smooth"), cursor: load("cursor"), fx: load("fx") }); }, []);
  useEffect(() => { document.documentElement.dataset.fx = prefs.fx ? "on" : "off"; }, [prefs.fx]);
  useEffect(() => { if (modal === "settings") setDraft(prefs); }, [modal, prefs]);
  useEffect(() => {
    const open = () => setModal("settings");
    addEventListener("site:open-settings", open);
    return () => removeEventListener("site:open-settings", open);
  }, []);

  const save = () => {
    try { for (const [k] of settings) localStorage.setItem(k, draft[k] ? "1" : "0"); } catch {}
    setPrefs(draft);
    setModal("");
    dispatchEvent(new Event("site:settings"));
  };

  useEffect(() => {
    let idle = 0, hover = 0, exec = 0;
    const article = document.querySelector<HTMLElement>("[data-minutes]");
    const read = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.round((scrollY / max) * 100) : 0;
      setPct(p);
      setFar(scrollY > 500);
      if (!article && p >= 95) setMode("VISITOR");
      const marks = [...document.querySelectorAll<HTMLElement>("[data-status]")];
      const current = p >= 99 ? marks.at(-1) : marks.filter((s) => s.getBoundingClientRect().top <= innerHeight / 3).at(-1);
      setSection(current?.dataset.status ?? marks[0]?.dataset.status ?? "");
      if (article) {
        const r = article.getBoundingClientRect();
        const left = Math.min(1, Math.max(0, (r.bottom - innerHeight) / Math.max(r.height - innerHeight, 1)));
        setMode(left ? `READ: ~${Math.ceil(left * Number(article.dataset.minutes))}min` : "READ: DONE");
      }
    };
    const onScroll = () => {
      read();
      if (article) return;
      const at = () => (scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1)) * 100;
      if (at() < 95) setMode("EXPLORING");
      clearTimeout(idle);
      idle = window.setTimeout(() => { if (at() > 5 && at() < 95) setMode("READING"); }, 1500);
    };
    const over = (e: Event) => {
      const next = (e.target as Element).closest<HTMLElement>("[data-hint]")?.dataset.hint ?? "";
      clearTimeout(hover);
      hover = window.setTimeout(() => setHint(next), 60);
    };
    const execute = (e: Event) => { setRun((e as CustomEvent<string>).detail); clearTimeout(exec); exec = window.setTimeout(() => setRun(""), 2000); };
    const clock = () => setTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    setHint("");
    setMode("VISITOR");
    clock();
    read();
    const tick = window.setInterval(clock, 1000);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", over);
    addEventListener("site:run", execute);
    return () => { clearInterval(tick); clearTimeout(idle); clearTimeout(hover); clearTimeout(exec); removeEventListener("scroll", onScroll); removeEventListener("site:run", execute); document.removeEventListener("pointerover", over); };
  }, [path]);

  useEffect(() => {
    let g = 0;
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape") return setModal("");
      if (e.key === "?") return setModal((m) => (m === "help" ? "" : "help"));
      if (modal) return;
      const chord = Date.now() - g < 900;
      g = 0;
      if (chord) {
        if (e.key === "g") scrollTo({ top: 0, behavior: "smooth" });
        else if (e.key === ",") setModal("settings");
        else if (jumps[e.key]) router.push(jumps[e.key]);
      } else if (e.key === "g") g = Date.now();
      else if (e.key === "G") scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      else if (e.key === "j") scrollBy({ top: 200, behavior: "smooth" });
      else if (e.key === "k") scrollBy({ top: -200, behavior: "smooth" });
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [modal, router]);

  // Lock scrolling and keep focus inside while an overlay is open.
  useEffect(() => {
    if (!modal) return;
    const before = document.activeElement as HTMLElement | null;
    dispatchEvent(new CustomEvent("site:lock", { detail: true }));
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLElement>("button")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dialog.current) return;
      const els = dialog.current.querySelectorAll<HTMLElement>("button, a, input");
      const start = els[0], end = els[els.length - 1];
      if (e.shiftKey && document.activeElement === start) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); start.focus(); }
    };
    addEventListener("keydown", trap);
    return () => {
      removeEventListener("keydown", trap);
      document.body.style.overflow = "";
      dispatchEvent(new CustomEvent("site:lock", { detail: false }));
      before?.focus({ preventScroll: true });
    };
  }, [modal]);

  const links = nav.map(([label, href]) => {
    const on = href === "/" ? path === "/" : path.startsWith(href);
    return <Link key={href} href={href} className={on ? "is-active" : ""} aria-current={on ? "page" : undefined} onClick={() => setModal("")}>{label}</Link>;
  });

  return (
    <>
      <header className="nav">
        <Link href="/" className="nav__brand"><Logo />hatem</Link>
        <nav aria-label="Main">{links}</nav>
        <button className="nav__burger" aria-label="Open menu" aria-expanded={modal === "menu"} onClick={() => setModal("menu")}><i /><i /><i /></button>
      </header>

      {modal && (
        <div className={`overlay overlay--${modal}`} role="dialog" aria-modal="true" aria-label={modal} onClick={(e) => e.target === e.currentTarget && setModal("")}>
          <div className="panel" ref={dialog} data-lenis-prevent>
            <div className="panel__head">
              <span>{"// "}{modal === "menu" ? "navigation" : modal === "help" ? "keyboard.shortcuts" : "site.settings"}</span>
              <button aria-label="Close" onClick={() => setModal("")}>✕</button>
            </div>
            {modal === "menu" && links}
            {modal === "help" && (
              <>
                {shortcuts.map(([group, rows]) => (
                  <section key={group}>
                    <h3>{group}</h3>
                    <dl>{rows.map(([keys, text]) => <div key={text}><dt>{keys.map((k, i) => <span key={i}>{i > 0 && " then "}<kbd>{k}</kbd></span>)}</dt><dd>{text}</dd></div>)}</dl>
                  </section>
                ))}
                <p className="panel__foot">Press <kbd>?</kbd> anytime to toggle this panel</p>
              </>
            )}
            {modal === "settings" && (
              <>
                <div className="toggles">
                  {settings.map(([k, title, text]) => (
                    <label key={k}><span>{title}<small>{text}</small></span><input type="checkbox" role="switch" checked={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.checked })} /></label>
                  ))}
                </div>
                <div className="panel__actions"><button onClick={() => setModal("")}>cancel</button><button className="is-primary" onClick={save}>save</button></div>
              </>
            )}
          </div>
        </div>
      )}

      <a className="side-tab" href={contact.cv} download aria-label="Download CV"><Logo /><span>Download CV</span></a>

      <button className={`top${far ? " is-on" : ""}`} onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
        <span aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>TOP
      </button>

      <div className="status">
        <span className="status__mode">[MODE: <b>{mode}</b> ]</span>
        <span className="status__path">{"// "}<b>{run ? `EXEC: ${run}` : hint ? `open → ${hint}` : section}</b></span>
        <span className="status__grow" />
        {lastPush && <a className="status__push" href={`${contact.github}/${lastPush}`} target="_blank" rel="noreferrer" title="Latest public push on GitHub"><b>▶</b> {lastPush}</a>}
        <span>{pct} %</span>
        <span className="status__bar"><i style={{ transform: `scaleX(${pct / 100})`, background: `hsl(${(224 + 148 * (pct / 100)) % 360} ${85 - 7 * (pct / 100)}% 52%)` }} /></span>
        <span className="status__time">{[...time].map((c, i) => <span key={i}><i key={c}>{c}</i></span>)}</span>
        <button onClick={() => setModal("settings")} aria-label="Site settings">S</button>
        <button onClick={() => setModal("help")} aria-label="Keyboard shortcuts">?</button>
      </div>

      {prefs.cursor && <Cursor />}
    </>
  );
}

// Dot plus trailing ring. Over buttons and cards the ring springs into four corner brackets; clicks send out a ripple.
function Cursor() {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const root = document.documentElement;
    let mx = -100, my = -100, raf = 0, last = 0, down = false, target: Element | null = null;
    // Position and velocity for x, y, width and height.
    const at = [-116, -116, 32, 32], speed = [0, 0, 0, 0];
    const move = (e: MouseEvent) => {
      if (!root.classList.contains("has-cursor")) { at[0] = e.clientX - 16; at[1] = e.clientY - 16; root.classList.add("has-cursor"); }
      mx = e.clientX;
      my = e.clientY;
      target = (e.target as Element).closest("a, button, label");
    };
    const press = (e: MouseEvent) => {
      down = true;
      const ripple = document.createElement("div");
      ripple.className = "cursor__ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.onanimationend = () => ripple.remove();
      box.current?.append(ripple);
    };
    const release = () => { down = false; };
    const hide = () => root.classList.remove("has-cursor");
    const key = (e: KeyboardEvent) => { if (e.key === "Tab") hide(); };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dot.current || !ring.current) return;
      if (target && !target.isConnected) target = null;
      const framed = target?.matches("button, .btn, .card, .service, .log, .tile, .project, .posts a, .related a, .links a, .project-nav a, .side-tab") ? target.getBoundingClientRect() : null;
      const size = (target ? 48 : 32) * (down ? 0.75 : 1);
      const goal = framed ? [framed.left - 6, framed.top - 6, framed.width + 12, framed.height + 12] : [mx - size / 2, my - size / 2, size, size];
      goal.forEach((g, i) => {
        if (framed) {
          // Critically damped spring, stepped exactly so it stays stable at any frame rate.
          const w = 20, d = at[i] - g, k = (speed[i] + w * d) * dt, decay = Math.exp(-w * dt);
          at[i] = g + (d + k) * decay;
          speed[i] = (speed[i] - w * k) * decay;
        } else { at[i] += (g - at[i]) * (1 - Math.exp(-17 * dt)); speed[i] = 0; }
      });
      dot.current.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      ring.current.classList.toggle("is-frame", !!framed);
      Object.assign(ring.current.style, { transform: `translate(${at[0]}px, ${at[1]}px)`, width: `${at[2]}px`, height: `${at[3]}px` });
    };
    addEventListener("mousemove", move);
    addEventListener("mousedown", press);
    addEventListener("mouseup", release);
    addEventListener("keydown", key);
    root.addEventListener("mouseleave", hide);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", move);
      removeEventListener("mousedown", press);
      removeEventListener("mouseup", release);
      removeEventListener("keydown", key);
      root.removeEventListener("mouseleave", hide);
      hide();
    };
  }, []);
  return (
    <div ref={box} className="cursor" aria-hidden>
      <div ref={dot} className="cursor__dot" />
      <div ref={ring} className="cursor__ring"><i /><i /><i /><i /></div>
    </div>
  );
}
