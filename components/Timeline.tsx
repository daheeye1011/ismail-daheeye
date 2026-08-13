import type { Experience } from "@/types/portfolio";
import Link from "next/link";

export function Timeline({
  items,
  compact = false,
}: {
  items: Experience[];
  compact?: boolean;
}) {
  return (
    <ol className="relative">
      {items.map((item, index) => (
        <li
          key={`${item.company}-${item.period}`}
          className="grid gap-4 border-t border-line py-10 md:grid-cols-[0.35fr_1fr]"
        >
          <div>
            <p className="font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm">{item.company}</p>
            <p className="text-sm text-muted">{item.role}</p>
            <p className="mt-2 text-xs text-muted">
              {item.period}
              <br />
              {item.location}
            </p>
          </div>
          <div>
            <p className="section-label">{item.chapter}</p>
            <h3 className="display mt-2 text-3xl leading-tight">{item.title}</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              {item.summary}
            </p>
            {!compact ? (
              <ul className="mt-5 max-w-2xl space-y-2 text-sm text-ink-soft">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="pl-4 before:mr-2 before:content-['–']">
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
      {compact ? (
        <li className="border-t border-line pt-6">
          <Link href="/journey" className="text-sm hover:underline">
            Full journey →
          </Link>
        </li>
      ) : null}
    </ol>
  );
}
