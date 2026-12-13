import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

export function generateStaticParams() {
  return projects.filter(project => project.caseStudy).map(project => ({ slug: project.kind }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(project => project.kind === slug && project.caseStudy);
  return project ? { title: project.name + " | Azra Ahmad Algifari", description: project.description } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(project => project.kind === slug);
  if (!project?.caseStudy) notFound();

  return (
    <main className="case-study section-pad" lang="id">
      <Link className="text-link" href="/#work">← Kembali ke proyek</Link>
      <header>
        <p className="eyebrow">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="case-study-subtitle">{project.title}</p>
        {project.website && <a className="live-site-link" href={project.website} target="_blank" rel="noreferrer">Buka situs Raffseal ↗</a>}
      </header>
      <p>{project.caseStudy.intro}</p>
      {project.caseStudy.sections.map(({ heading, paragraphs }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph.split("*").map((part, index) => index % 2 ? <em key={index}>{part}</em> : part)}</p>)}
        </section>
      ))}
      <dl className="project-facts">
        <div><dt>Peran</dt><dd>{project.caseStudy.role ?? "Pengembangan backend dalam tim"}</dd></div>
        <div><dt>Konteks</dt><dd>{project.context}</dd></div>
        <div><dt>Teknologi</dt><dd>{project.stack}</dd></div>
        {project.status && <div><dt>Kode sumber</dt><dd>{project.status}</dd></div>}
        {project.demo && <div><dt>Demo</dt><dd><a className="case-study-demo" href={project.demo}>Buka AcadAgent ↗</a></dd></div>}
      </dl>
    </main>
  );
}