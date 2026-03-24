const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-8">
        <a href="#home" className="font-heading text-2xl leading-none text-text">
          JG.
        </a>
        <div className="flex w-full flex-wrap items-center justify-between gap-3 md:w-auto md:gap-6">
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-2 md:gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-muted transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:text-sm md:tracking-[0.2em]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn-secondary text-xs uppercase tracking-[0.2em] md:text-sm">
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
