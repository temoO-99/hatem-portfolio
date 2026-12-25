"use client";
import Link from "next/link";
import { contact, services } from "@/data/content";
import { TronGrid } from "./canvas";
import { openSettings } from "./Chrome";

export default function Footer() {
  return (
    <footer className="footer">
      <TronGrid />
      <div className="footer__inner">
        <p className="footer__mark">HATEM</p>
        <p className="footer__tag">built to run every day.</p>
        <nav aria-label="Footer">
          <div><Link href="/">home</Link><Link href="/about">about</Link><Link href="/contact">contact</Link></div>
          <div><Link href="/services">services</Link>{services.map((s) => <Link key={s.slug} className="small" href={`/services/${s.slug}`}>{s.short}</Link>)}</div>
          <div><Link href="/portfolio">work</Link><Link href="/articles">writing</Link></div>
          <div>
            <Link href="/links">elsewhere</Link>
            {([["github", contact.github], ["linkedin", contact.linkedin], ["twitter", contact.x]] as const).map(([l, h]) => <a key={l} className="small" href={h} target="_blank" rel="noreferrer">{l} ↗</a>)}
          </div>
        </nav>
        <p className="footer__legal footer__legal--row"><Link href="/terms-and-conditions">terms</Link> · <Link href="/privacy-policy">privacy</Link> · <button onClick={openSettings}>site settings</button></p>
        <p className="footer__legal">Made in Cairo {"//"} hatem.2026</p>
      </div>
    </footer>
  );
}
