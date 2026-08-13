import type { Metadata } from "next";
import { profile } from "@/content/portfolio";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ismail Daheeye — email, LinkedIn, GitHub, and resume.",
};

export default function ContactPage() {

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SectionLabel>Contact</SectionLabel>
      <h1 className="display max-w-3xl text-4xl leading-tight md:text-6xl">
        Let’s build something that lasts.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
        Exploring software development roles across systems, full-stack products,
        and reliability. Reach me directly.
      </p>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border-t border-line pt-5">
          <p className="text-sm text-muted">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-lg hover:underline"
          >
            {profile.email}
          </a>
        </div>
        <div className="border-t border-line pt-5">
          <p className="text-sm text-muted">LinkedIn</p>
          <a
            href={profile.linkedin}
            className="mt-2 inline-block text-lg hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            /in/ismail-daheeye ↗
          </a>
        </div>
        <div className="border-t border-line pt-5">
          <p className="text-sm text-muted">GitHub</p>
          <a
            href={profile.github}
            className="mt-2 inline-block text-lg hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            /daheeye1011 ↗
          </a>
        </div>
        <div className="border-t border-line pt-5">
          <p className="text-sm text-muted">Resume</p>
          <a
            href={profile.resumeUrl}
            className="mt-2 inline-block text-lg hover:underline"
          >
            Download PDF ↗
          </a>
        </div>
        <div className="border-t border-line pt-5">
          <p className="text-sm text-muted">Location</p>
          <p className="mt-2 text-lg">{profile.location}</p>
        </div>
      </div>
    </section>
  );
}
