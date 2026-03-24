export type ContactLink = {
  label: string;
  href: string;
};

export type PortfolioProfile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
  socials: ContactLink[];
};

export type ProjectItem = {
  title: string;
  summary: string;
  image: string;
  href: string;
  stack: string[];
  impact: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  location: string;
  summary: string;
  image: string;
  href: string;
  tools: string[];
  highlights: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type PortfolioContent = {
  profile: PortfolioProfile;
  about: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  contactIntro: string;
};
