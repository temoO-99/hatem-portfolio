import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { articles, long, minutes } from "@/data/articles";
import Glyph from "@/components/site/Glyph";
import { Arrow, Cta, Shared, Tags } from "@/components/site/ui";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return { title: a?.title, description: a?.excerpt };
}

// Small highlighter: comments, strings, then keywords.
const TOKEN = /(\/\/.*|\/\*[\s\S]*?\*\/|(?<=^|\n)#.*)|("(?:[^"\\]|\\.)*")|\b(public|class|interface|await|var|false|true|Task|return)\b/g;
function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    out.push(code.slice(last, m.index), <span key={m.index} className={m[1] ? "tk-c" : m[2] ? "tk-s" : "tk-k"}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  return [...out, code.slice(last)];
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <header className="article-header" data-status={`writing.${slug}`}>
        <div className="column">
          <Link className="back" href="/articles" data-head><span>←</span> Back to Writing</Link>
          <div className="article-meta" data-glyph-host><Glyph pattern={a.glyph} color="blue" /><time dateTime={a.date}>{long(a.date)}</time><i>·</i><span>{minutes(a)} min read</span></div>
          <Shared name={`article-title-${a.slug}`}><h1 data-head>{a.title}</h1></Shared>
          <p data-head>{a.excerpt}</p>
          <div><Tags items={a.tags} /></div>
        </div>
      </header>
      <article className="prose column" data-minutes={minutes(a)}>
        {a.body.map((b, i) => (
          <section key={i}>
            {b.h && <h2>{b.h}</h2>}
            {b.p?.map((t) => <p key={t}>{t}</p>)}
            {b.list && <ol>{b.list.map((t) => <li key={t}>{t}</li>)}</ol>}
            {b.code && <pre tabIndex={0} data-lenis-prevent-horizontal><code>{highlight(b.code)}</code></pre>}
          </section>
        ))}
      </article>
      <aside className="related section--alt">
        <div className="column">
          <h2>Related</h2>
          <div data-glyph-group>
            <Link href={`/services/${a.service}`} data-glyph-host><Glyph pattern="101000101" size={20} />View Related Service <Arrow /></Link>
            <Link href={`/portfolio/${a.project}`} data-glyph-host><Glyph pattern="010111010" size={20} />View Related Project <Arrow /></Link>
          </div>
        </div>
      </aside>
      <Cta status={`writing.${slug}.start`} title="Want to discuss this?" sub="If you've solved it differently, or you're stuck on the same thing, write to me." label="Get in Touch" />
    </>
  );
}
