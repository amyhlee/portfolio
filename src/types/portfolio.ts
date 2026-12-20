/**
 * Portfolio Type Definitions
 * Defines the structure for all portfolio content sections
 */

export interface Stat {
  value: string;
  label: string;
}

export interface Specialty {
  title: string;
  description: string;
}

export interface About {
  mission: string;
  bio: string[];
  stats: Stat[];
  specialties: Specialty[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  highlights: string[];
  role?: string;
  impact?: string;
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Skills {
  categories: SkillCategory[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface Contact {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  socialLinks: SocialLink[];
}

export interface SiteContent {
  url: string;
  name: string;
  title: string;
  description: string;
}

export interface HeroContent {
  label: string;
  headline: string;
  summary: string;
  email: string;
  resumeUrl: string;
}

export interface PortfolioData {
  about: About;
  projects: Project[];
  skills: Skills;
  contact: Contact;
}
