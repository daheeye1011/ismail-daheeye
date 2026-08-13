export type ProjectCategory =
  | "Professional"
  | "Full-Stack"
  | "Systems"
  | "Tools";

export interface Profile {
  name: string;
  displayName: string;
  title: string;
  location: string;
  specialties: string[];
  headline: string;
  summary: string;
  about: string[];
  focusAreas: string[];
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
}

export interface Project {
  slug: string;
  number: string;
  featured: boolean;
  title: string;
  subtitle: string;
  organization: string;
  year: string;
  status: string;
  description: string;
  longDescription: string[];
  role: string;
  statValue: string;
  statLabel: string;
  tags: string[];
  categories: ProjectCategory[];
  stack: string[];
  highlights: string[];
  href: string;
  accent: string;
}

export interface Experience {
  order: number;
  company: string;
  role: string;
  period: string;
  location: string;
  chapter: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  location: string;
  period: string;
  notes: string[];
}
