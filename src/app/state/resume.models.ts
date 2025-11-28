export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  summary: string;
  availability: string;
  email: string;
  phone: string;
  experienceYears: number;
  focusAreas: string[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  achievements: string[];
  impact: string;
  stack: string[];
  theme: string;
}

export interface Project {
  id: string;
  name: string;
  company: string;
  description: string;
  impact: string;
  metrics: string[];
  stack: string[];
  category: string;
  theme: string;
  link?: string;
}

export interface SkillCategory {
  title: string;
  accent: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  focus: string;
  achievements: string[];
}

export interface Highlight {
  title: string;
  detail: string;
  accent: string;
}

export interface ResumeState {
  profile: Profile;
  highlights: Highlight[];
  experiences: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  education: Education[];
  selectedProjectId: string | null;
  selectedExperienceCompany: string | null;
  activeSection: string;
}

