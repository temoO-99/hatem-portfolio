import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { availability, contact } from "@/data/content";
import type { Project } from "@/data/projects";
import Art from "./Art";
import Glyph from "./Glyph";

export const img = (f: string) => `/images/${f}`;
export const Arrow = () => <span className="arrow" aria-hidden>→</span>;
export const Pill = () => <p className="pill"><i />{availability}</p>;
export const Tags = ({ items, blue }: { items: string[]; blue?: boolean }) => <ul className={`tags${blue ? " tags--blue" : ""}`}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
export const Marks = ({ items, mark = "+", className = "" }: { items: string[]; mark?: "+" | "-"; className?: string }) => (
  <ul className={`marks ${className}`}>{items.map((t) => <li key={t}><b className={mark === "+" ? "is-yes" : "is-no"} aria-hidden>{mark}</b>{t}</li>)}</ul>
);

export function PageHeader({ title, sub, pill, typed, status, children }: { title: string; sub: string; pill?: boolean; typed?: string; status: string; children?: ReactNode }) {
  return (
    <header className="page-header" data-status={status}>
      <div className="container page-header__in">
        <div>
          <h1 data-scramble={typed ? "100" : "200"} aria-label={title}>{title}</h1>
          <p className="page-header__sub" {...(typed ? { "data-type": typed } : { "data-head": true })}>{sub}</p>
          {pill && <div><Pill /></div>}
        </div>
        {children}
      </div>
    </header>
  );
}

export function Section({ title, sub, alt, dots, status, className = "", back, children }: { title?: string; sub?: string; alt?: boolean; dots?: boolean; status: string; className?: string; back?: ReactNode; children: ReactNode }) {
  return (
    <section className={`section${alt ? " section--alt" : ""} ${className}`} data-status={status}>
      {dots && <div className="bg dots" aria-hidden><i /></div>}
      {back}
      <div className="container">
        {title && <header className="section__head" data-reveal><h2>{title}</h2>{sub && <p className="sub">{sub}</p>}</header>}
        {children}
      </div>
    </section>
  );
}

export function Cta({ title, sub, label, alt, big, status, subject }: { title: string; sub: string; label: string; alt?: boolean; big?: boolean; status: string; subject?: string }) {
  return (
    <section className={`section cta${alt ? " section--alt" : ""}${big ? " cta--big" : ""}`} data-status={status}>
      <div className="container center">
        <Glyph pattern="010111010" color="blue" size={48} order="radial" />
        <h2 data-reveal>{title}</h2>
        <p className="sub">{sub}</p>
        {subject
          ? <a className="btn btn--primary btn--large" href={`mailto:${contact.email}?subject=${encodeURIComponent(subject)}`}>{label}</a>
          : <Link className="btn btn--primary btn--large" href="/contact">{label}</Link>}
      </div>
    </section>
  );
}

// Pairs an element with its counterpart on the next page, so it moves there instead of fading.
export const Shared = ({ name, children }: { name: string; children: ReactNode }) => <ViewTransition name={name} share="morph" default="none">{children}</ViewTransition>;

export const Media = ({ p }: { p: Project }) => (p.image ? <img src={img(p.image)} alt={`${p.title} preview`} loading="lazy" /> : <Art kind={p.art!} />);

export function ProjectCard({ p, first }: { p: Project; first?: boolean }) {
  return (
    <Link href={`/portfolio/${p.slug}`} className={`project${p.featured ? " project--featured" : ""}`} data-glyph-host data-hint={p.slug}>
      <Shared name={`project-img-${p.slug}`}><div className={`project__media${p.art ? " has-art" : ""}`}><Media p={p} /></div></Shared>
      <div className="project__body">
        <div className="project__top">
          <Glyph pattern={p.glyph} color={first ? "blue" : "ink"} size={28} />
          <span className="year">{p.year}</span><span className="category">{p.category}</span>
        </div>
        <Shared name={`project-title-${p.slug}`}><h3>{p.title}</h3></Shared>
        <p className="role">{p.role}</p>
        <p className="project__sub">{p.subtitle}</p>
        <p className="project__text">{p.text}</p>
        <Marks items={p.features} className="marks--mono" />
        <Tags items={p.tags} />
        <span className="more">{p.featured ? "View case study" : "View details"} <Arrow /></span>
      </div>
    </Link>
  );
}
