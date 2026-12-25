import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import Art from "@/components/site/Art";
import { AsciiReveal } from "@/components/site/canvas";
import Glyph from "@/components/site/Glyph";
import { Arrow, Cta, Marks, Shared, Tags, img } from "@/components/site/ui";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.text };
}

const Figure = ({ file, caption }: { file: string; caption: string }) => <figure><img src={img(file)} alt={caption} loading="lazy" /><figcaption>{caption}</figcaption></figure>;

const PageGrid = ({ items }: { items: Project[] }) => (
  <div className="page-grid">
    {items.map((x) => (
      <Link key={x.slug} href={`/portfolio/${x.slug}`} className="tile" data-hint={x.slug} data-glyph-host>
        <img src={img(x.image!)} alt="" loading="lazy" />
        <h3>{x.title}</h3>
        <p>{x.subtitle}</p>
      </Link>
    ))}
  </div>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], n = projects.length, prev = projects[(i - 1 + n) % n], next = projects[(i + 1) % n];
  const status = `project.${slug}`;
  return (
    <>
      <header className="page-header" data-status={status}>
        <div className="container">
          <Link className="back" href="/portfolio" data-head><span>←</span> All Projects</Link>
          <div className="project-meta" data-glyph-host><Glyph pattern={p.glyph} color="blue" size={40} /><span className="year">{p.year}</span><span className="badge">{p.category}</span></div>
          <Shared name={`project-title-${p.slug}`}><h1 data-head>{p.title}</h1></Shared>
          <p className="project-role">{p.role}</p>
          <p className="project-sub" data-head>{p.subtitle}</p>
        </div>
      </header>

      <section className="project-hero section--alt">
        {p.image ? <AsciiReveal src={img(p.image)} alt={`${p.title} preview`} className="project-hero__image" seconds={3} delay={0.3} onScroll peek={false} /> : <div className="project-hero__image has-art"><Art kind={p.art!} /></div>}
      </section>

      <section className="section" data-status={`${status}.story`}>
        <div className="container project-cols">
          <aside>
            <div><h2>Key features</h2><Marks items={p.features} className="marks--side" /></div>
            <div><h2>Technologies</h2><Tags items={p.tags} blue /></div>
            {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">{p.page ? "Open Live Demo" : "Visit Live Site"} <span aria-hidden>↗</span></a>}
            {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer">View Source <span aria-hidden>↗</span></a>}
            {!p.demo && !p.code && <p className="project-private">The code for this project is private.</p>}
          </aside>
          <article>
            {p.body.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul className="bullets">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {s.pair && <div className="figure-row">{s.pair.map(([f, c]) => <Figure key={f} file={f} caption={c} />)}</div>}
                {s.pages && <PageGrid items={projects.filter((x) => x.page)} />}
                {s.image && <Figure file={s.image[0]} caption={s.image[1]} />}
              </section>
            ))}
          </article>
        </div>
      </section>

      <nav className="project-nav section--alt" aria-label="Projects">
        <Link href={`/portfolio/${prev.slug}`} data-hint={prev.slug}><small>← Previous</small>{prev.title}</Link>
        <Link href="/portfolio" className="project-nav__all" data-glyph-host><Glyph pattern="101010101" size={24} />All Projects</Link>
        <Link href={`/portfolio/${next.slug}`} data-hint={next.slug}><small>Next <Arrow /></small>{next.title}</Link>
      </nav>
      <Cta status={`${status}.start`} title="Working on something similar?" sub="Tell me about the system, the people using it and what's getting in the way." label="Let's Talk" />
    </>
  );
}
