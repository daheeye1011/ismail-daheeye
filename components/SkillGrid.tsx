import type { SkillGroup } from "@/types/portfolio";

export function SkillGrid({ skills }: { skills: SkillGroup[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {skills.map((group) => (
        <div key={group.name} className="border-t border-line pt-6">
          <h3 className="text-sm text-muted">{group.name}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-chip/60 px-3 py-1.5 text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
