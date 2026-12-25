import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { Cta, PageHeader, ProjectCard, Section } from "@/components/site/ui";

export const metadata: Metadata = { title: "Work", description: "Parking and access control, e-commerce, reporting, ERPNext apps and front-end projects by Hatem Mohamed." };

export default function Work() {
  return (
    <>
      <PageHeader title="Work" status="work" pill sub="Systems that run every day, projects I'm building for myself, and front-end concepts. Each page covers the problem and how I approached it." />
      <Section title="Featured Projects" sub="The work that shaped how I build software." status="work.featured">
        <div className="stack" data-glyph-group>{projects.filter((p) => p.featured).map((p, i) => <ProjectCard key={p.slug} p={p} first={!i} />)}</div>
      </Section>
      <Section title="More Projects" sub="Landing pages designed and built for fictional businesses, and earlier front-end work." status="work.more" alt>
        <div className="grid grid--3 grid--wide" data-glyph-group>{projects.filter((p) => !p.featured).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </Section>
      <Cta status="work.start" title="Have a similar challenge?" sub="Tell me what you're building and where it's getting difficult." label="Let's Talk" />
    </>
  );
}
