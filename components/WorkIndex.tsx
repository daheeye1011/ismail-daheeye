"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { FeaturedProject, ProjectRow } from "@/components/ProjectCard";

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Professional",
  "Full-Stack",
  "Systems",
  "Tools",
];

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.categories.includes(filter));
  }, [filter, projects]);

  const [featured, ...rest] = visible;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-4 py-2 text-sm ${
              filter === item
                ? "bg-ink text-paper"
                : "border border-line hover:border-ink"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        {visible.length} project{visible.length === 1 ? "" : "s"}
      </p>
      {featured ? <FeaturedProject project={featured} /> : null}
      <div>
        {rest.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
