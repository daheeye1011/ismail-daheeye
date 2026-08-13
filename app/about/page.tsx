import type { Metadata } from "next";
import Link from "next/link";
import { education, profile, skills } from "@/content/portfolio";
import { SectionLabel } from "@/components/SectionLabel";
import { SkillGrid } from "@/components/SkillGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ismail Daheeye is a software developer with a Bachelor of Computer Science Honours from Carleton University, based in Ottawa.",
};

export default function AboutPage() {

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SectionLabel>About</SectionLabel>
      <h1 className="display max-w-4xl text-4xl leading-tight md:text-6xl">
        Who I am
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        I’m {profile.name}, a {profile.title.toLowerCase()} based in{" "}
        {profile.location}, working across {profile.specialties.slice(0, 3).join(", ")}.
      </p>

      <div className="mt-14 grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-sm bg-ink p-8 text-paper">
          <p className="font-mono text-xs tracking-[0.2em] opacity-70">ID</p>
          <p className="display mt-16 text-5xl leading-none">Ismail Daheeye</p>
          <p className="mt-6 text-sm opacity-80">{profile.title}</p>
          <p className="mt-1 text-sm opacity-80">{profile.location}</p>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-ink-soft">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className="mt-20">
        <SectionLabel>What I do</SectionLabel>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {profile.focusAreas.map((area) => (
            <li key={area} className="border-t border-line pt-4 text-ink-soft">
              {area}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="display mt-4 text-3xl md:text-5xl">
          A practical stack, kept sharp.
        </h2>
        <div className="mt-10">
          <SkillGrid skills={skills} />
        </div>
      </section>

      <section className="mt-20">
        <SectionLabel>Education</SectionLabel>
        <div className="mt-8 space-y-8">
          {education.map((item) => (
            <article key={item.school} className="border-t border-line pt-8">
              <p className="text-sm text-muted">{item.period}</p>
              <h3 className="display mt-2 text-3xl">{item.school}</h3>
              <p className="mt-2 text-ink-soft">
                {item.degree}
                {item.field ? ` · ${item.field}` : ""}
              </p>
              <p className="text-sm text-muted">{item.location}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {item.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-16 flex flex-wrap gap-3">
        <Link
          href="/work"
          className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper"
        >
          View my work
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm"
        >
          Get in touch
        </Link>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
