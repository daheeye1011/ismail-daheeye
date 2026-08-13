import type { Metadata } from "next";
import { getProjects } from "@/content/portfolio";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected software projects across client systems, backend services, and full-stack products.",
};

export default function WorkPage() {
  const projects = getProjects();

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SectionLabel>Work</SectionLabel>
      <h1 className="display max-w-4xl text-4xl leading-tight md:text-6xl">
        Software you can ship, observe, and keep improving.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
        Case studies from Warner Bros. Discovery, Solacom, and independent
        full-stack work — client performance, diagnostics, and product systems.
      </p>
      <div className="mt-12">
        <WorkIndex projects={projects} />
      </div>
    </section>
  );
}
