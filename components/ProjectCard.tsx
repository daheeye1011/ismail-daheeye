import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="grid gap-8 border-t border-line py-10 md:grid-cols-2 md:gap-12 md:py-14">
      <div>
        <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
          <span className="font-mono">{project.number}</span>
          <span>{project.subtitle}</span>
        </div>
        <h3 className="display mt-4 text-3xl leading-tight md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm text-muted">
          {project.organization} · {project.year}
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
          {project.description}
        </p>
        <div className="mt-8">
          <p className="display text-4xl">{project.statValue}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{project.statLabel}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-chip px-3 py-1 text-xs">
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/work/${project.slug}`}
          className="mt-8 inline-flex text-sm hover:underline"
        >
          View case study ↗
        </Link>
      </div>
      <ProjectVisual
        accent={project.accent}
        title={project.title}
        number={project.number}
      />
    </article>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid gap-4 border-t border-line py-7 transition hover:bg-paper-2/60 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:px-2"
    >
      <span className="font-mono text-sm text-muted">{project.number}</span>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-xl tracking-tight md:text-2xl">{project.title}</h3>
          <span className="text-sm text-muted">{project.subtitle}</span>
        </div>
        <p className="mt-1 text-sm text-muted">
          {project.organization} · {project.year}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs text-ink-soft">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="md:text-right">
        <p className="display text-2xl">{project.statValue}</p>
        <p className="mt-1 max-w-xs text-xs text-muted md:ml-auto">
          {project.statLabel}
        </p>
        <p className="mt-3 text-sm text-muted transition group-hover:text-ink">
          View ↗
        </p>
      </div>
    </Link>
  );
}
