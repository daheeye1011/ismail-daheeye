import Link from "next/link";
import type { Profile } from "@/types/portfolio";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="section-label">[ Contact ]</p>
          <h2 className="display mt-4 max-w-sm text-3xl leading-tight text-ink md:text-4xl">
            Let’s build something that lasts.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Exploring software development roles across systems, full-stack
            products, and reliability.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-muted">Ottawa</p>
          <p>Canada</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 block hover:underline"
          >
            {profile.email}
          </a>
          <Link href="/contact" className="inline-block hover:underline">
            Start a conversation ↗
          </Link>
        </div>
        <div className="space-y-3 text-sm">
          <a
            href={profile.linkedin}
            className="block hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn /in/ismail-daheeye
          </a>
          <a
            href={profile.github}
            className="block hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            GitHub /daheeye1011
          </a>
          <a href={profile.resumeUrl} className="block hover:underline">
            Download resume
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-line px-5 py-5 text-xs text-muted md:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
