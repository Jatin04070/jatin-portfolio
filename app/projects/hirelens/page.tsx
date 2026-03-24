import Link from "next/link";

const highlights = [
  { label: "Job Postings", value: "180", note: "modeled across analyst and BI roles" },
  { label: "Companies", value: "16", note: "represented in the market sample" },
  { label: "Best-Fit Role", value: "BI Analyst", note: "based on current skill alignment" },
  { label: "Top Gap", value: "Power BI", note: "highest-value skill to add next" }
];

const workflow = [
  "Generated a structured local dataset of analyst and BI openings across major Indian cities, including role, salary, work mode, experience band, and skill requirements.",
  "Loaded the dataset into SQLite to support reusable SQL analysis for skill demand, city clusters, and role distribution.",
  "Built a Python analysis pipeline to compare current skills against the market, calculate role-fit scores, and identify the highest-priority skill gaps.",
  "Exported the analysis into a dashboard-ready format and presented the outputs through a polished frontend focused on business storytelling."
];

const insights = [
  "SQL appeared as the strongest baseline skill across the market sample.",
  "Delhi NCR emerged as the highest-density region for early-career analyst and BI opportunities.",
  "The current profile aligned most strongly with BI Analyst roles, while Power BI, Dashboarding, and Excel surfaced as the most valuable next skills.",
  "The project ended with a practical three-month roadmap to convert market demand into a focused upskilling plan."
];

const stack = ["Python", "SQL", "SQLite", "HTML", "CSS", "JavaScript", "Market Analysis", "Dashboard Storytelling"];

export default function HireLensPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-6 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="reveal space-y-6" style={{ ["--delay" as string]: "20ms" }}>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-accent hover:underline"
        >
          <span aria-hidden>&larr;</span>
          Back to projects
        </Link>
        <div className="rounded-[2rem] border border-line bg-surface px-6 py-8 shadow-editorial md:px-10 md:py-12">
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Case Study</p>
          <h1 className="mt-4 max-w-3xl font-heading text-5xl leading-[0.92] text-text md:text-7xl">
            HireLens
          </h1>
          <p className="mt-3 text-xl text-muted">Job Market Skill Gap Analyzer</p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-text/90">
            HireLens is a portfolio analytics project built to answer a practical career question:
            which analyst roles best match my current profile, and which skills should I learn next to
            become more competitive in the job market?
          </p>
        </div>
      </div>

      <section className="reveal grid gap-4 sm:grid-cols-2 xl:grid-cols-4" style={{ ["--delay" as string]: "100ms" }}>
        {highlights.map((item) => (
          <article key={item.label} className="rounded-2xl border border-line bg-surface p-5 shadow-editorial">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{item.label}</p>
            <p className="mt-3 font-heading text-4xl leading-none text-text">{item.value}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <header className="reveal" style={{ ["--delay" as string]: "150ms" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Project Goal</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.96] text-text sm:text-5xl">
            Turn labor-market demand into a clear personal roadmap.
          </h2>
        </header>
        <div className="reveal rounded-[1.75rem] border border-line bg-surface p-6 shadow-editorial md:p-8" style={{ ["--delay" as string]: "220ms" }}>
          <p className="text-base leading-8 text-text/90">
            Instead of building another generic dashboard, I wanted a project that connected analytics
            with an actual business-style decision. The idea was to study analyst and BI openings,
            measure which skills employers ask for most often, compare those requirements with my current
            resume, and then convert the difference into a focused learning plan.
          </p>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <header className="reveal" style={{ ["--delay" as string]: "260ms" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Workflow</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.96] text-text sm:text-5xl">
            From synthetic postings to portfolio-ready insight.
          </h2>
        </header>
        <div className="reveal space-y-4" style={{ ["--delay" as string]: "330ms" }}>
          {workflow.map((item, index) => (
            <article key={item} className="rounded-[1.5rem] border border-line bg-surface p-6 shadow-editorial">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">Step {index + 1}</p>
              <p className="mt-3 leading-8 text-text/90">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <header className="reveal" style={{ ["--delay" as string]: "360ms" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Key Findings</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.96] text-text sm:text-5xl">
            The analysis surfaced both strengths and next-step gaps.
          </h2>
        </header>
        <div className="reveal rounded-[1.75rem] border border-line bg-surface p-6 shadow-editorial md:p-8" style={{ ["--delay" as string]: "430ms" }}>
          <ul className="grid gap-4 text-base leading-8 text-text/90">
            {insights.map((item) => (
              <li key={item} className="rounded-2xl border border-line/80 bg-bg/55 px-5 py-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <header className="reveal" style={{ ["--delay" as string]: "470ms" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-accent">Tech Stack</p>
          <h2 className="mt-3 font-heading text-4xl leading-[0.96] text-text sm:text-5xl">
            Tools used to build the pipeline and dashboard.
          </h2>
        </header>
        <div className="reveal rounded-[1.75rem] border border-line bg-surface p-6 shadow-editorial md:p-8" style={{ ["--delay" as string]: "540ms" }}>
          <div className="flex flex-wrap gap-3">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.14em] text-muted"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 leading-8 text-text/90">
            The project combines data generation, SQL analysis, business-focused reasoning, and visual
            storytelling in a single end-to-end workflow designed for analytics interviews.
          </p>
        </div>
      </section>
    </main>
  );
}
