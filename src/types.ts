export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Education {
  period: string;
  degree: string;
  institution: string;
}

export interface Project {
  title: string;
  description: string;
  category: 'web' | 'utility' | 'fullstack';
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Certification {
  title: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
