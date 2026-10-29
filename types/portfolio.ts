import { ReactNode } from "react";

export interface PersonalInfo {
  name: string;
  fullName: string;
  role: string;
  subtitle: string;
  shortBio: string;
  longBio: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  resumeUrl: string;
  profileImage: string;
  yearsOfExperience: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface CTAButton {
  label: string;
  type: "scroll" | "download";
  target: string;
}

export interface HeroConfig {
  title: string;
  roles: string[];
  description: string;
  metrics: Metric[];
  ctaButtons: CTAButton[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram?: string;
  youtube?: string;
  twitter?: string;
  substack?: string;
  portfolio: string;
}

export interface Skill {
  name: string;
  icon: ReactNode;
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: ReactNode;
  skills: Skill[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  metrics: Metric[];
  stack: Skill[];
  companyLogo?: string;
  companyWebsite?: string;
}

export interface Project {
  title: string;
  summary: string;
  year: string;
  category: string;
  stack: string[];
  highlights: string[];
  problem?: string;
  solution?: string;
  metrics?: Metric[];
  impact?: string;
  layout?: "left" | "right";
  previewComponent?: ReactNode;
  githubUrl?: string;
  liveUrl?: string;
  slug?: string;
}

export interface NavItem {
  name: string;
  icon: any;
  href: string;
  action?: string;
}

export interface PortfolioConfig {
  personal: PersonalInfo;
  social: SocialLinks;
  hero: HeroConfig;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  navigation: NavItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    siteUrl: string;
  };
}
