import type { Metadata } from "next";
import Link from "next/link";
import { articles, brief } from "@/data/articles";
import Glyph from "@/components/site/Glyph";
import { Arrow, Cta, PageHeader, Section, Shared, Tags } from "@/components/site/ui";

export const metadata: Metadata = { title: "Writing", description: "Notes on .NET, real-time systems, ERPNext, payments and Arabic interfaces." };

export default function Writing() {
  return (
    <>
      <PageHeader title="Writing" status="writing" typed="800,1500" sub="Notes on .NET, real-time systems, ERPNext and building software in two languages." />
      <Section title="Featured" status="writing.featured">
        <div className="grid grid--3 grid--gap" data-glyph-group>
          {articles.filter((a) => a.featured).map((a, i) => (
            <Link key={a.slug} href={`/articles/${a.slug}`} className="tile tile--post" data-glyph-host data-hint={a.slug}>
              <div className="tile__top"><Glyph pattern={a.glyph} color={i ? "ink" : "blue"} size={28} /><time dateTime={a.date}>{brief(a.date)}</time></div>
              <Shared name={`article-title-${a.slug}`}><h3>{a.title}</h3></Shared><p>{a.excerpt}</p><Tags items={a.tags} />
              <span className="more">Read article <Arrow /></span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="More Posts" status="writing.more" alt>
        <div className="posts" data-glyph-group>
          {articles.filter((a) => !a.featured).map((a) => (
            <Link key={a.slug} href={`/articles/${a.slug}`} data-glyph-host data-hint={a.slug}>
              <Glyph pattern={a.glyph} size={20} /><div><Shared name={`article-title-${a.slug}`}><h3>{a.title}</h3></Shared><Tags items={a.tags} /></div><time dateTime={a.date}>{brief(a.date)}</time>
            </Link>
          ))}
        </div>
      </Section>
      <Cta status="writing.start" title="What problem are you facing?" sub="I write about things I run into in real work. If you have a question, let's discuss it." label="Let's Discuss" />
    </>
  );
}
