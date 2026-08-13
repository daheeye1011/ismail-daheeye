import type { Metadata } from "next";
import { experience } from "@/content/portfolio";
import { SectionLabel } from "@/components/SectionLabel";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Work experience across Warner Bros. Discovery and Solacom Technologies — client systems, diagnostics, and platform quality.",
};

export default function JourneyPage() {

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SectionLabel>My journey</SectionLabel>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h1 className="display max-w-3xl text-4xl leading-tight md:text-6xl">
          Where I have worked
        </h1>
        <p className="text-sm text-muted">Foundations → Today</p>
      </div>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
        Software engineering across streaming clients, emergency-communications
        platforms, and the tools that make those systems observable.
      </p>
      <div className="mt-12">
        <Timeline items={experience} />
      </div>
    </section>
  );
}
