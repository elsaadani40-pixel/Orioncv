export type ThemeMode = 'dark' | 'light';
export type TemplateId = 'modern' | 'minimal' | 'executive' | 'developer';

export interface Portfolio {
  id: string;
  userId: string;
  slug: string;
  templateId: TemplateId;
  isPublished: boolean;
  customDomain?: string;
  theme: {
    primary: string;
    mode: ThemeMode;
    accent?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords?: string[];
  };
  customCss?: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface HeroSection {
  name: string;
  title: string;
  bio: string;
  avatarUrl?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface AboutSection {
  text: string;
  imageUrl?: string;
}

export interface SkillsSection {
  skills: string[];
  categories?: { name: string; items: string[] }[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  imageUrl?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ContactSection {
  email: string;
  phone?: string;
  location?: string;
}

export type SectionContent = HeroSection | AboutSection | SkillsSection | ExperienceItem[] | ProjectItem[] | ContactSection;

export interface PortfolioContent {
  hero: HeroSection;
  about: AboutSection;
  skills: SkillsSection;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  contact: ContactSection;
}
