import Link from "next/link";
import Image from "next/image";

import { SectionShell } from "@/components/SectionShell";
import type { ProjectItem } from "@/types/portfolio";

type ProjectsProps = {
  projects: ProjectItem[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <SectionShell
      id="projects"
      kicker="Selected Work"
      title="Projects focused on analytics, reporting, and business clarity."
      description="From dashboarding and churn modeling to market intelligence with measurable, decision-ready outputs."
    >
      <div className="grid gap-5">
        {projects.map((project, index) => {
          const isExternal = /^https?:\/\//.test(project.href);

          return (
            <article
              key={project.title}
              className="reveal group overflow-hidden rounded-2xl border border-line bg-surface shadow-editorial transition-transform duration-300 hover:-translate-y-1"
              style={{ ["--delay" as string]: `${index * 90 + 50}ms` }}
            >
              <div className="grid md:grid-cols-[0.42fr_0.58fr]">
                <div className="relative min-h-52 overflow-hidden border-b border-line md:border-b-0 md:border-r">
                  <Image
                    src={project.image}
                    alt={`${project.title} placeholder preview`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <h3 className="font-heading text-3xl leading-tight text-text">{project.title}</h3>
                  <p className="text-muted">{project.summary}</p>
                  <p className="text-sm text-text">{project.impact}</p>
                  <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                    {project.stack.map((skill) => (
                      <li key={skill} className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[0.12em] text-muted">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-accent hover:underline"
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                  >
                    {isExternal ? "View Project" : "View Case Study"}
                    <span aria-hidden>+</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
