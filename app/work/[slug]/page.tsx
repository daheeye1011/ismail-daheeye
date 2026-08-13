import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/content/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SectionLabel } from "@/components/SectionLabel";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Not found" };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const allProjects = getProjects();

  if (!project) notFound();

  const next =
    allProjects.find((item) => Number(item.number) === Number(project.number) + 1) ??
    allProjects[0];

  return (
    <article className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <p className="text-sm text-muted">
        <Link href="/work" className="hover:underline">
          Work
        </Link>{" "}
        / {project.number}
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <p className="section-label">{project.subtitle}</p>
          <h1 className="display mt-3 text-4xl leading-tight md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            {project.organization} · {project.year} · {project.role}
          </p>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-ink-soft">
          {project.description}
        </p>
      </div>

      <div className="mt-12">
        <ProjectVisual
          accent={project.accent}
          title={project.title}
          number={project.number}
        />
      </div>

      <section className="mt-16 grid gap-10 border-t border-line pt-12 md:grid-cols-3">
        <div>
          <SectionLabel>Outcome</SectionLabel>
          <p className="display text-4xl">{project.statValue}</p>
          <p className="mt-3 text-sm text-muted">{project.statLabel}</p>
        </div>
        <div>
          <SectionLabel>Stack</SectionLabel>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full bg-chip px-3 py-1 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <SectionLabel>Tags</SectionLabel>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((item) => (
              <span key={item} className="text-sm text-ink-soft">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 max-w-3xl space-y-5 text-base leading-relaxed text-ink-soft">
        {project.longDescription.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="mt-16 border-t border-line pt-12">
        <SectionLabel>What shipped</SectionLabel>
        <ul className="mt-6 max-w-3xl space-y-3">
          {project.highlights.map((item) => (
            <li key={item} className="border-b border-line pb-3 text-ink-soft">
              {item}
            </li>
          ))}
        </ul>
        {project.href ? (
          <a
            href={project.href}
            className="mt-8 inline-block text-sm hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Related link ↗
          </a>
        ) : null}
      </section>

      {next ? (
        <section className="mt-20 border-t border-line pt-10">
          <p className="section-label">Next</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-3 inline-block display text-3xl hover:underline md:text-4xl"
          >
            {next.title} ↗
          </Link>
        </section>
      ) : null}
    </article>
  );
}
