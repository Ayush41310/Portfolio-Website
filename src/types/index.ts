export interface Project {
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  date: string;
  github?: string;
  live?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  gpa: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}
