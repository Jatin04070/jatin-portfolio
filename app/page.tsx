import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { ResumeCTA } from "@/components/ResumeCTA";
import { Skills } from "@/components/Skills";
import { portfolioContent } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-8">
        <Hero profile={portfolioContent.profile} />
        <About paragraphs={portfolioContent.about} />
        <Experience experiences={portfolioContent.experience} />
        <Projects projects={portfolioContent.projects} />
        <Skills skills={portfolioContent.skills} />
        <ResumeCTA resumeUrl={portfolioContent.profile.resumeUrl} />
        <Contact
          email={portfolioContent.profile.email}
          intro={portfolioContent.contactIntro}
          socials={portfolioContent.profile.socials}
        />
      </main>
      <footer className="border-t border-line py-7">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>(c) {new Date().getFullYear()} {portfolioContent.profile.name}.</p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </footer>
    </>
  );
}
