import Link from "next/link";
import type { Profile } from "@/types/portfolio";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="reveal mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
      <div className="flex flex-col gap-3 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{profile.location}</p>
        <p className="max-w-2xl md:text-right">
          {profile.title} · {profile.specialties.join(" · ")}
        </p>
      </div>
      <h1 className="display-roman mt-10 text-[clamp(3.4rem,13vw,9.4rem)] leading-[0.82] tracking-[-0.055em] text-ink">
        {profile.displayName}
      </h1>
      <div className="mt-10 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
        <p className="display max-w-2xl text-2xl leading-snug text-ink md:text-4xl">
          {profile.headline}
        </p>
        <p className="max-w-xl text-base leading-relaxed text-ink-soft">
          {profile.summary}
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/work"
          className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition hover:bg-ink-soft"
        >
          View work
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm transition hover:border-ink"
        >
          Get in touch
        </Link>
        <a
          href={profile.resumeUrl}
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm transition hover:border-ink"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
