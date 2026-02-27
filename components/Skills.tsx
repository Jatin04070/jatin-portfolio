import { SectionShell } from "@/components/SectionShell";
import type { SkillGroup } from "@/types/portfolio";

type SkillsProps = {
  skills: SkillGroup[];
};

export function Skills({ skills }: SkillsProps) {
  return (
    <SectionShell
      id="skills"
      kicker="Capabilities"
      title="A practical toolkit for analytics and business intelligence."
      description="Built around SQL, Python, structured analysis, and stakeholder communication."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, groupIndex) => (
          <article
            key={group.category}
            className="reveal rounded-2xl border border-line bg-surface p-5 shadow-editorial"
            style={{ ["--delay" as string]: `${groupIndex * 90 + 40}ms` }}
          >
            <h3 className="font-heading text-2xl text-text">{group.category}</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item} className="border-b border-line/80 pb-2 last:border-none last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
