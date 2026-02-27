type ResumeCTAProps = {
  resumeUrl: string;
};

export function ResumeCTA({ resumeUrl }: ResumeCTAProps) {
  return (
    <section id="resume" className="scroll-mt-24 border-t border-line py-14 md:py-20">
      <div className="reveal relative overflow-hidden rounded-3xl border border-line bg-surface p-8 shadow-editorial sm:p-10">
        <div className="absolute -left-12 -top-14 h-36 w-36 rounded-full bg-accent/10 blur-2xl" aria-hidden />
        <p className="text-sm uppercase tracking-[0.24em] text-accent">Resume</p>
        <h2 className="mt-3 max-w-2xl font-heading text-4xl leading-tight text-text sm:text-5xl">
          Need a concise overview of my analytics background and project work?
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Download my resume for education, internship experience, projects, and technical strengths.
        </p>
        <a href={resumeUrl} className="btn-primary mt-8 inline-flex">
          Download Resume
        </a>
      </div>
    </section>
  );
}
