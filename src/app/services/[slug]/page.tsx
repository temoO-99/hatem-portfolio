import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/content";
import { Minesweeper, Particles, Showcase } from "@/components/site/canvas";
import Glyph from "@/components/site/Glyph";
import { Arrow, Cta, Marks, Section, Shared } from "@/components/site/ui";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.text };
}
const tone = { cascade: "", build: " is-orange", runner: "", network: " is-green" };

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const at = `services.${slug}`;
  return (
    <>
      <header className="page-header" data-status={at}>
        <div className="container">
          <Link className="back" href="/services" data-head><span>←</span> All Services</Link>
          <div className="service-head" data-glyph-host data-head>
            <Glyph pattern={s.glyph} color={s.color} size={56} story={s.story} cycle />
            <div><Shared name={`service-title-${s.slug}`}><h1>{s.title}</h1></Shared><p className={`service-tag${tone[s.bg]}`}>{s.tagline}</p></div>
          </div>
          <p className="page-header__sub" data-head>{s.text}</p>
        </div>
      </header>
      <div className="showcase"><Showcase kind={s.bg} /></div>
      <Section title="The Problem" sub={s.intro} status={`${at}.problem`} alt back={<Minesweeper />}>
        <div className="grid grid--4 grid--gap">{s.problems.map(([t, d]) => <div key={t} className="tile tile--solid"><h3>{t}</h3><p>{d}</p></div>)}</div>
        <p className="note"><em>{s.note}</em></p>
      </Section>
      <Section title="What Changes After" status={`${at}.outcomes`} dots><div><Marks items={s.outcomes} className="marks--wide" /></div></Section>
      <Section title="What You Get" sub="The actual pieces of work." status={`${at}.deliverables`} alt>
        <div className="grid grid--4 grid--gap">{s.deliverables.map(([t, d]) => <div key={t} className="tile tile--big"><h3>{t}</h3><p>{d}</p></div>)}</div>
      </Section>
      <Section title="Who This Is For" status={`${at}.fit`} back={<Particles />}>
        <div className="fit">
          <div><h3>Good fit</h3><Marks items={s.fit} /></div>
          <div><h3>Not the right fit</h3><Marks items={s.notFit} mark="-" /></div>
        </div>
      </Section>
      <Section title="Investment" status={`${at}.investment`} alt>
        <div className="price">
          <p className="price__figure">Quoted per project</p>
          <p>Depends on the scope, the integrations involved and the state of any existing system.</p>
          <p><b>Includes:</b> everything listed under What You Get, plus a handover.</p>
        </div>
        <p className="note">Send me the outline and I&apos;ll tell you what I&apos;d need to know before giving you a figure.</p>
      </Section>
      <Section status={`${at}.proof`}>
        <div className="proof">
          <strong>{s.proof[0]}</strong>
          <p>{s.proof[1]}</p>
          {s.proof[2] && <Link className="more" href={`/portfolio/${s.proof[2]}`}>View case study <Arrow /></Link>}
        </div>
      </Section>
      <Cta big status={`${at}.start`} title="Start with a conversation" sub="Tell me what's going on with your system. If I'm not the right person for it, I'll say so." label={s.cta} subject={s.title} />
    </>
  );
}
