import type { ContactLink } from "@/types/portfolio";

import { SectionShell } from "@/components/SectionShell";

type ContactProps = {
  email: string;
  intro: string;
  socials: ContactLink[];
};

export function Contact({ email, intro, socials }: ContactProps) {
  return (
    <SectionShell id="contact" kicker="Contact" title="Open to entry-level analytics and BI opportunities." description={intro}>
      <div className="space-y-6 rounded-2xl border border-line bg-surface p-6 shadow-editorial">
        <a href={`mailto:${email}`} className="group block w-fit text-2xl font-semibold text-text sm:text-3xl">
          <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
            {email}
          </span>
        </a>
        <ul className="flex flex-wrap gap-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="btn-secondary"
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
