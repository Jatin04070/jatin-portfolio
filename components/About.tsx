import { SectionShell } from "@/components/SectionShell";

type AboutProps = {
  paragraphs: string[];
};

export function About({ paragraphs }: AboutProps) {
  return (
    <SectionShell
      id="about"
      kicker="About"
      title="Translating business requirements into data-backed decisions."
      description="I focus on analysis quality, clear reporting, and practical recommendations."
    >
      <div className="space-y-5 text-lg leading-relaxed text-muted">
        {paragraphs.map((paragraph, index) => (
          <p key={paragraph} className="reveal" style={{ ["--delay" as string]: `${index * 70 + 40}ms` }}>
            {paragraph}
          </p>
        ))}
      </div>
    </SectionShell>
  );
}
