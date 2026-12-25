import Link from "next/link";
import { homeFacts, problems, services } from "@/data/content";
import { articles, minutes } from "@/data/articles";
import { projects } from "@/data/projects";
import { AsciiReveal, DataRain, Minesweeper } from "@/components/site/canvas";
import Glyph from "@/components/site/Glyph";
import { Arrow, Cta, Media, Shared, Tags } from "@/components/site/ui";

export default function Home() {
  return (
    <div className="home">
      <section className="hero" data-status="init">
        <DataRain />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__pre" data-intro>3+ years · <Link href="/portfolio">{projects.length} projects</Link></p>
            <h1 aria-label="Hello, I'm Hatem Mohamed">
              <span aria-hidden className="hero__line" data-intro>Hello, I&apos;m</span><br />
              <span aria-hidden className="hero__name" data-intro data-compile="blocks" data-alt="temoO-99">Hatem Mohamed</span>
            </h1>
            <p className="hero__role" data-intro data-compile="binary">Full-Stack Software Engineer (.NET &amp; C#)</p>
            <p className="hero__tag" data-intro>I build business web applications end to end: database design, REST APIs, real-time messaging and the front end.</p>
            <div className="row" data-intro>
              <Link className="btn btn--primary" href="/services">See my approach</Link>
              <Link className="btn" href="/portfolio">Case studies</Link>
            </div>
          </div>
          <div className="hero__visual"><AsciiReveal src="/images/portrait.png" alt="Hatem Mohamed, Full-Stack Software Engineer" seconds={3} delay={0.4} /></div>
        </div>
        <span className="hero__chevron" aria-hidden />
      </section>

      <section className="section section--alt" data-status="the_problem">
        <Minesweeper />
        <div className="scanline" />
        <div className="container">
          <header data-reveal><h2>The Problem</h2><p className="sub">Business software rarely fails on the happy path. It fails where devices, payments, reports and people meet.</p></header>
          <ol className="problems">
            {problems.map(([title, text], i) => <li key={title}><span className="problems__n">[0{i + 1}]</span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <p className="problems__after">Shipping is only half the job. At Techno Builders I also trained 50+ end users and resolved 30+ technical issues a month, so the system kept being used after launch.</p>
        </div>
      </section>

      <section className="section" data-status="who_i_am">
        <div className="container">
          <div className="about">
            <div>
              <h2>Who I Am</h2>
              <p className="about__lead">A computer and systems engineer from Cairo. I started with front-end templates, moved into ERPNext, and now build .NET platforms that run parking facilities every day.</p>
              <Link className="btn" href="/about">More about me</Link>
            </div>
            <dl className="facts">{homeFacts.map(([v, l]) => <div key={v}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="section" data-status="proof">
        <div className="container">
          <h2 className="sr-only">Featured Work</h2>
          <div className="work">
            {projects.slice(0, 3).map((p, i) => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className={`card${i ? "" : " card--lead"}`} data-hint={p.slug}>
                <Shared name={`project-img-${p.slug}`}><div className="card__media"><Media p={p} /></div></Shared>
                <div className="card__body">
                  <p className="card__meta"><span className="year">{p.year}</span>{p.role}</p>
                  <Shared name={`project-title-${p.slug}`}><h3>{p.title}</h3></Shared>
                  <p className="card__text">{p.text}</p>
                  <Tags items={p.tags.slice(0, 3)} />
                  <span className="more">View case study <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="center"><Link className="btn btn--primary" href="/portfolio">View all projects</Link></div>
        </div>
      </section>

      <section className="section section--alt" data-status="how_i_help">
        <div className="scanline" />
        <div className="container services">
          <div data-reveal>
            <h2>How I Help</h2>
            <p className="sub">Four areas I can take on, from the database to the screen.</p>
            <Link className="btn" href="/services">View all services</Link>
          </div>
          <div className="rows" data-glyph-group>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="service" data-glyph-host data-hint={s.slug}>
                <Glyph pattern={s.glyph} color={s.color} story={s.story} />
                <div><Shared name={`service-title-${s.slug}`}><h3>{s.title}</h3></Shared><p>{s.text}</p></div>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-status="writing">
        <div className="scanline" />
        <div className="container">
          <h2>Writing</h2>
          <div className="rows rows--log">
            {articles.slice(0, 2).map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="log" data-hint={a.slug}>
                <span className="log__date">{minutes(a)} min read</span>
                <div><Shared name={`article-title-${a.slug}`}><h3>{a.title}</h3></Shared><p>{a.excerpt}</p></div>
                <Arrow />
              </Link>
            ))}
          </div>
          <div className="center"><Link className="btn" href="/articles">All writing</Link></div>
        </div>
      </section>

      <Cta big status="start" title="Let's Talk" sub="Hiring for a .NET full-stack role, or need a system built? Tell me about it." label="Tell Me About It" />
    </div>
  );
}
