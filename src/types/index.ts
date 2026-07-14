export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  challenges: string;
  outcome: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  category: string; // used for filtering, e.g. "React", "Java", "AI/ML"
  featured?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  category: "Cloud" | "Programming" | "AI" | "Web" | "Cybersecurity" | "Other";
}

export type SkillCategory =
  | "Programming Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "AI/ML"
  | "Cloud"
  | "DevOps"
  | "Tools"
  | "Soft Skills";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  icon: string; // lucide icon name, resolved in component
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string; // "Present" allowed
  description: string;
  type: "internship" | "education" | "achievement" | "leadership";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  score: string;
  description?: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string; // lucide icon name
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}
