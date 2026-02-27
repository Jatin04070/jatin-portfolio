import Image from "next/image";

import type { PortfolioProfile } from "@/types/portfolio";

type HeroProps = {
  profile: PortfolioProfile;
};

export function Hero({ profile }: HeroProps) {
  return (
    <section id="home" className="scroll-mt-28 pb-14 pt-10 md:pb-20 md:pt-16">
      <div className="grid items-end gap-10 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <p className="reveal text-sm uppercase tracking-[0.24em] text-accent" style={{ ["--delay" as string]: "0ms" }}>
            {profile.role}
          </p>
          <h1
            className="reveal font-heading text-5xl leading-[0.88] text-text sm:text-6xl md:text-7xl"
            style={{ ["--delay" as string]: "80ms" }}
          >
            {profile.name}
          </h1>
          <p className="reveal max-w-2xl text-xl text-muted md:text-2xl" style={{ ["--delay" as string]: "140ms" }}>
            {profile.tagline}
          </p>
          <p className="reveal max-w-xl text-base text-muted" style={{ ["--delay" as string]: "200ms" }}>
            {profile.bio}
          </p>
          <div className="reveal flex flex-wrap gap-3 pt-2" style={{ ["--delay" as string]: "260ms" }}>
            <a className="btn-primary" href={`mailto:${profile.email}`}>
              Contact Me
            </a>
            <a className="btn-secondary" href={profile.resumeUrl}>
              View Resume
            </a>
          </div>
        </div>
        <aside className="reveal relative overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-editorial" style={{ ["--delay" as string]: "140ms" }}>
          <div className="absolute -right-12 -top-10 h-28 w-28 rounded-full bg-accent/10 blur-xl" aria-hidden />
          <Image
            src={profile.avatar}
            alt={`${profile.name} placeholder portrait`}
            width={720}
            height={900}
            className="h-auto w-full rounded-xl border border-line object-cover"
            priority
          />
          <div className="mt-5 space-y-2 text-sm text-muted">
            <p>{profile.location}</p>
            <p>{profile.availability}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
