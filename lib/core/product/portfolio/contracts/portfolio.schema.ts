import { z } from 'zod';

export const HeroSchema = z.object({
  name: z.string().min(1).max(100),
  title: z.string().max(100),
  bio: z.string().max(500),
  avatarUrl: z.string().url().optional(),
  socialLinks: z.object({
    github: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    twitter: z.string().url().optional(),
  }).optional(),
});

export const AboutSchema = z.object({
  text: z.string().min(10).max(2000),
  imageUrl: z.string().url().optional(),
});

export const SkillsSchema = z.object({
  skills: z.array(z.string()).min(1),
  categories: z.array(z.object({
    name: z.string(),
    items: z.array(z.string()),
  })).optional(),
});

export const ExperienceItemSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  period: z.string().min(1),
  description: z.string().min(10),
  technologies: z.array(z.string()).optional(),
});

export const ProjectItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(10),
  imageUrl: z.string().url().optional(),
  technologies: z.array(z.string()),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
});

export const ContactSchema = z.object({
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string().optional(),
});

export const PortfolioContentSchema = z.object({
  hero: HeroSchema,
  about: AboutSchema,
  skills: SkillsSchema,
  experience: z.array(ExperienceItemSchema),
  projects: z.array(ProjectItemSchema),
  contact: ContactSchema,
});
