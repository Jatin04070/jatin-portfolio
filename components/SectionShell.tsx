import { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  kicker: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({ id, kicker, title, description, children, className }: SectionShellProps) {
  return (
    <section id={id} className={`scroll-mt-24 border-t border-line/80 py-14 md:py-20 ${className ?? ""}`}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
        <header className="reveal" style={{ ["--delay" as string]: "20ms" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-accent">{kicker}</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.95] text-text sm:text-5xl">{title}</h2>
          {description ? <p className="mt-4 max-w-md text-muted">{description}</p> : null}
        </header>
        <div className="reveal" style={{ ["--delay" as string]: "100ms" }}>
          {children}
        </div>
      </div>
    </section>
  );
}
