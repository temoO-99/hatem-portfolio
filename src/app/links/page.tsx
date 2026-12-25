import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/data/content";

export const metadata: Metadata = { title: "Links", description: "Every place to find Hatem Mohamed online." };
const groups: [string, [string, string, string][]][] = [
  ["Contact", [["Website", "Portfolio, services, and writing", "/"], ["Email", contact.email, `mailto:${contact.email}`], ["WhatsApp", "Business inquiries", contact.whatsapp], ["CV", "Download as PDF", contact.cv]]],
  ["Social", [["LinkedIn", "Professional network", contact.linkedin], ["GitHub", "Public repositories", contact.github], ["Twitter / X", "@z__hatem", contact.x], ["Instagram", "@z___hatem", contact.instagram], ["Facebook", "Hatem Mohamed", contact.facebook]]],
  ["Projects", [["Landing Pages", "Fifteen concept pages with live demos", "/portfolio/landing-pages"], ["Online Store", "Vue.js clothing store", "https://online-store-gilt-ten.vercel.app/"]]],
];

export default function Links() {
  return (
    <div className="links" data-status="links">
      <header><h1 data-type="100,500">&gt; hatem</h1><p>Full-Stack Software Engineer (.NET &amp; C#)</p></header>
      {groups.map(([g, rows], i) => (
        <section key={g}>
          <h2 data-reveal><span>0{i + 1}</span> {g}</h2>
          {rows.map(([label, desc, href]) => {
            const out = href.startsWith("http");
            const body = <><b>{label}</b><small>{desc}</small><span className="arrow" aria-hidden>{out ? "↗" : "→"}</span></>;
            return href.startsWith("/") && href !== contact.cv ? <Link key={label} href={href}>{body}</Link> : <a key={label} href={href} {...(out ? { target: "_blank", rel: "noreferrer" } : href === contact.cv ? { download: true } : {})}>{body}</a>;
          })}
        </section>
      ))}
      <footer>Hatem Mohamed</footer>
    </div>
  );
}
