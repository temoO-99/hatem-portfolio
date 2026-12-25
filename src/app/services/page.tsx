import type { Metadata } from "next";
import Link from "next/link";
import { engagement, services, whyMe } from "@/data/content";
import Glyph, { type GlyphColor } from "@/components/site/Glyph";
import { Arrow, Cta, PageHeader, Section, Shared } from "@/components/site/ui";

export const metadata: Metadata = { title: "Services", description: "ASP.NET Core APIs, real-time and access control systems, e-commerce and ERPNext customization." };

export default function Services() {
  return (
    <>
      <PageHeader title="Services" status="services" sub="Most business systems work on their own. The trouble starts where they have to work together." />
      <Section title="How I Work" sub="Four areas, depending on what your business needs right now." status="services.work">
        <div className="grid grid--2" data-glyph-group>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="tile tile--service" data-glyph-host data-hint={s.slug}>
              <Glyph pattern={s.glyph} color={s.color} size={40} story={s.story} />
              <Shared name={`service-title-${s.slug}`}><h3>{s.title}</h3></Shared>
              <p className={`tagline${s.color === "orange" ? " is-orange" : ""}`}>{s.tagline}</p>
              <p>{s.text}</p>
              <span className="more more--quiet">Learn more <Arrow /></span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Why Work With Me" status="services.why" alt dots>
        <div className="grid grid--4">{whyMe.map((v) => <div key={v.title} className="tile" data-glyph-host><Glyph pattern={v.glyph} color={v.color as GlyphColor} order="radial" /><h3>{v.title}</h3><p>{v.text}</p></div>)}</div>
      </Section>
      <Section title="Engagement Structure" sub="Three ways to work together." status="services.engagement">
        <div className="grid grid--3">{engagement.map((v) => <div key={v.title} className="tile" data-glyph-host><Glyph pattern={v.glyph} color={v.color as GlyphColor} order="radial" /><h3>{v.title}</h3><p>{v.text}</p><span className="year">{v.tag}</span></div>)}</div>
      </Section>
      <Cta alt status="services.start" title="Start with a conversation" sub="Not sure which one fits? Describe the problem and we can work it out." label="Get in Touch" />
    </>
  );
}
