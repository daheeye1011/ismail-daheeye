import type { SkillGroup } from "@/types/portfolio";

export function PlatformMarquee({ skills }: { skills: SkillGroup[] }) {
  const items = skills.flatMap((group) => group.items);
  const loop = [...items, ...items];

  return (
    <section className="overflow-hidden border-y border-line py-8">
      <p className="section-label mx-auto mb-6 max-w-7xl px-5 md:px-8">
        [ Technical skills ]
      </p>
      <div className="flex marquee-track w-max gap-10 px-5 text-2xl text-ink md:text-4xl">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="display whitespace-nowrap">
            {item}
            <span className="mx-8 text-line">/</span>
          </span>
        ))}
      </div>
    </section>
  );
}
