export type SocialLink = {
  label: string;
  href: string;
  handle?: string;
};

export type Profile = {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  identifier: string;
  email: string;
  location: { city: string; region: string; country: string; short: string };
  company: { name: string; registration: string };
  socials: { github: SocialLink; linkedin: SocialLink };
  /** Path under /public, e.g. "/images/profile/portrait.jpg". null shows the placeholder. */
  portrait: string | null;
  availability: {
    /** Set to false to hide the availability indicator entirely. */
    show: boolean;
    label: string;
  };
  cv: {
    /** Set to true once the PDF has been added at `file`. */
    available: boolean;
    /** Path under /public. */
    file: string;
    downloadName: string;
  };
  hero: {
    heading: string[];
    description: string;
  };
  bio: {
    intro: string;
    paragraphs: string[];
    interests: string[];
    philosophy: string[];
    quote: string;
  };
  experienceYears: string;
};

export type ProjectStatus = "live" | "in-development" | "discontinued";

export type CaseStudySection = {
  heading: string;
  body?: string[];
  list?: string[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  url: string | null;
  role: string[];
  summary: string;
  description: string[];
  keyAspects: string[];
  contributions: string[];
  /** Only list technologies that are confirmed. Empty arrays are hidden on the site. */
  technologies: string[];
  /** Path under /public. null renders a project-specific placeholder. */
  screenshot: string | null;
  /** Accent colour used by the placeholder visual. */
  accent: string;
  caseStudy: CaseStudySection[];
  featured: boolean;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type ExperienceItem = {
  organisation: string;
  position: string;
  registration?: string;
  location: string;
  type: string;
  period?: string;
  description: string;
  responsibilities: string[];
};

export type EducationItem = {
  institution: string;
  degree: string;
  discipline: string;
  classification: string;
  cgpa: string;
  period?: string;
  summary?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingTime: number;
  html: string;
};
