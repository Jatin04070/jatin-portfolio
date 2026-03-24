import Image from "next/image";

import { SectionShell } from "@/components/SectionShell";
import type { ExperienceItem } from "@/types/portfolio";

type ExperienceProps = {
  experiences: ExperienceItem[];
};

export function Experience({ experiences }: ExperienceProps) {
  return (
    <SectionShell
      id="experience"
      kicker="Experience"
      title="Internship work grounded in reporting, analysis, and business support."
      description="Hands-on experience where data cleaning, SQL reporting, and stakeholder understanding came together."
    >
      <div className="grid gap-5">
        {experiences.map((experience, index) => (
          <article
            key={`${experience.company}-${experience.role}`}
            className="reveal group overflow-hidden rounded-2xl border border-line bg-surface shadow-editorial transition-transform duration-300 hover:-translate-y-1"
            style={{ ["--delay" as string]: `${index * 90 + 50}ms` }}
          >
            <div className="grid md:grid-cols-[0.42fr_0.58fr]">
              <div className="relative min-h-52 overflow-hidden border-b border-line md:border-b-0 md:border-r">
                <Image
                  src={experience.image}
                  alt={`${experience.role} preview`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="space-y-4 p-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-accent">{experience.duration}</p>
                  <h3 className="font-heading text-3xl leading-tight text-text">{experience.role}</h3>
                  <p className="text-sm uppercase tracking-[0.12em] text-muted">
                    {experience.company} | {experience.location}
                  </p>
                </div>
                <p className="text-muted">{experience.summary}</p>
                <ul className="grid gap-3 text-sm leading-7 text-text">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-2xl border border-line/80 bg-bg/60 px-4 py-3">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2" aria-label={`${experience.role} tools and skills`}>
                  {experience.tools.map((tool) => (
                    <li key={tool} className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[0.12em] text-muted">
                      {tool}
                    </li>
                  ))}
                </ul>
                <a
                  href={experience.href}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-accent hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Profile
                  <span aria-hidden>+</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
