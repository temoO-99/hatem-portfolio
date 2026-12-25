import type { Metadata } from "next";
import { aboutFacts, career, notDo, recognition, story, ticker, values } from "@/data/content";
import { AsciiReveal, ContributionGrid, GameOfLife } from "@/components/site/canvas";
import Glyph, { type GlyphColor } from "@/components/site/Glyph";
import { Cta, Marks, PageHeader, Section } from "@/components/site/ui";

export const metadata: Metadata = { title: "About", description: "Computer and systems engineer from Cairo, building .NET platforms and ERPNext customizations." };

export default function About() {
  return (
    <>
      <PageHeader title="About" status="about" pill sub="From front-end templates at university to a parking platform that handles 50K+ transactions a day. 3+ years building business software, from the database to the screen.">
        <AsciiReveal src="/images/portrait.png" alt="Hatem Mohamed" className="portrait portrait--small" />
      </PageHeader>

      <section className="facts-band" data-status="about.numbers">
        <dl className="container facts facts--two">{aboutFacts.map(([v, l]) => <div key={v}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
      </section>

      <Section title="My Story" status="about.story">
        <div className="story">
          <div>
            <p className="story__lead">I&apos;m a <b>Full-Stack Software Engineer</b> working with <b>.NET and C#</b>. I build the systems a business runs on, and I stay close to the people who use them.</p>
            {story.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="life"><GameOfLife /></div>
        </div>
      </Section>

      <div className="ticker" aria-label={`Technologies: ${ticker.join(", ")}`} role="img">
        <div>{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <Section title="Recognition" status="about.recognition" alt>
        <div className="grid grid--3">
          {recognition.map((r) => (
            <div key={r.title} className="tile tile--row" data-glyph-host>
              <Glyph pattern={r.glyph} color="orange" order="cascade" />
              <div><h3>{r.title}</h3><p className="tile__source">{r.source}</p><p>{r.text}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="How I Think About Work" status="about.values" dots>
        <div className="grid grid--4">
          {values.map((v) => <div key={v.title} className="tile" data-glyph-host><Glyph pattern={v.glyph} color={v.color as GlyphColor} order="rise" /><h3>{v.title}</h3><p>{v.text}</p></div>)}
        </div>
      </Section>

      <Section title="What I Don't Do" sub="Better to say it early." status="about.boundaries" alt><Marks items={notDo} mark="-" className="marks--wide" /></Section>

      <Section title="Career Commits" sub="A version-controlled history of how I got here." status="about.career" back={<ContributionGrid />}>
        <div className="commits-wrap"><i className="commits__line" aria-hidden />
        <ol className="commits">
          {career.map((c) => (
            <li key={c.title} className={c.head ? "is-head" : ""}>
              <Glyph pattern={c.glyph} color={c.head ? "blue" : "ink"} size={14} dormant />
              <h3><span className="year">{c.year}</span>{c.title}{c.head && <em>HEAD</em>}</h3>
              <p>{c.text}</p>
              <div className="diff">
                {([["+", c.added], ["~", c.changed], ["-", c.removed ?? []]] as const).map(([sign, rows]) => rows.length > 0 && (
                  <ul key={sign} data-sign={sign}>{rows.map((r) => <li key={r}><b>{sign}</b>{r}</li>)}</ul>
                ))}
              </div>
            </li>
          ))}
        </ol></div>
      </Section>

      <Cta alt status="about.start" title="Let's talk" sub="Hiring, or planning a system? I'd like to hear what you're working on." label="Get in Touch" />
    </>
  );
}
