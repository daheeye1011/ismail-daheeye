import Link from "next/link";
import { getPortfolio } from "@/content/portfolio";
import { FeaturedProject, ProjectRow } from "@/components/ProjectCard";
import { Hero } from "@/components/Hero";
import { PlatformMarquee } from "@/components/PlatformMarquee";
import { SectionLabel } from "@/components/SectionLabel";
import { SkillGrid } from "@/components/SkillGrid";
import { Timeline } from "@/components/Timeline";

export default function HomePage() {
  const { profile, projects, experience, skills } = getPortfolio();
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <>
      <Hero profile={profile} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <SectionLabel>Selected case studies</SectionLabel>
            <h2 className="display max-w-3xl text-3xl leading-tight md:text-5xl">
              Systems, products, and tools: from internships to shipped software.
            </h2>
          </div>
          <Link href="/work" className="hidden text-sm hover:underline md:inline">
            All case studies →
          </Link>
        </div>
        {featured[0] ? <FeaturedProject project={featured[0]} /> : null}
        {featured.slice(1).map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
        {rest.slice(0, 2).map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
        <div className="mt-8 md:hidden">
          <Link href="/work" className="text-sm hover:underline">
            All case studies →
          </Link>
        </div>
      </section>

      <PlatformMarquee skills={skills} />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-28">
        <div>
          <SectionLabel>About</SectionLabel>
          <h2 className="display max-w-md text-3xl leading-tight md:text-5xl">
            I build software people can run, and systems teams can trust.
          </h2>
        </div>
        <div>
          <p className="max-w-xl text-base leading-relaxed text-ink-soft">
            {profile.about[0]}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
            {profile.about[1]}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.focusAreas.map((area) => (
              <span key={area} className="rounded-full bg-chip px-3 py-1.5 text-sm">
                {area}
              </span>
            ))}
          </div>
          <Link href="/about" className="mt-8 inline-block text-sm hover:underline">
            More about me →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <SectionLabel>How I work</SectionLabel>
        <h2 className="display max-w-3xl text-3xl leading-tight md:text-5xl">
          Languages, platforms, and practices I keep close.
        </h2>
        <div className="mt-12">
          <SkillGrid skills={skills} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <SectionLabel>My journey</SectionLabel>
            <h2 className="display text-3xl md:text-5xl">Where I have worked</h2>
          </div>
          <p className="hidden text-sm text-muted md:block">Foundations → Today</p>
        </div>
        <Timeline items={experience} compact />
      </section>
    </>
  );
}
