import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/data/content";
import CopyButton from "@/components/site/CopyButton";
import Glyph from "@/components/site/Glyph";
import { Arrow, PageHeader, Section } from "@/components/site/ui";

export const metadata: Metadata = { title: "Contact", description: "Email, LinkedIn and other ways to reach Hatem Mohamed." };
const steps = [
  ["I read and reply", "You'll hear from me by email, with my thoughts or a few questions."],
  ["We talk it through", "If it looks like a fit, we set up a call to go over the details."],
  ["A clear next step", "A proposal, an interview, or an honest answer that I'm not the right person."],
];

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" status="contact" typed="600,1200" pill sub="A job, a project or a question. I read every message." />
      <Section title="How to Reach Me" sub="Email works best. Tell me what you're working on." status="contact.reach" alt dots>
        <div className="grid grid--3" data-glyph-group>
          <div className="tile tile--contact is-primary" data-glyph-host>
            <Glyph pattern="010111010" color="blue" />
            <div><small>Email (Preferred)</small><span className="tile__value">{contact.email}</span></div>
            <div className="tile__actions"><a className="more" href={`mailto:${contact.email}`}>Send email <Arrow /></a><CopyButton text={contact.email} /></div>
          </div>
          <a className="tile tile--contact" href={contact.linkedin} target="_blank" rel="noreferrer" data-glyph-host data-hint="linkedin">
            <Glyph pattern="101010101" />
            <div><small>LinkedIn</small><span className="tile__value">in/hatem-mohamed</span></div>
            <span className="more">View profile <Arrow /></span>
          </a>
          <Link className="tile tile--contact" href="/links" data-glyph-host data-hint="links">
            <Glyph pattern="110111011" />
            <div><small>All Links</small><span className="tile__value">Socials, projects, and more</span></div>
            <span className="more">View all <Arrow /></span>
          </Link>
        </div>
      </Section>
      <Section title="What Happens Next" status="contact.next">
        <ol className="grid grid--3 grid--wide steps">{steps.map(([t, d], i) => <li key={t}><span>[0{i + 1}]</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </Section>
    </>
  );
}
