import { z } from 'zod';

export const cvFormSchema = z.object({
  fullName: z.string().min(2).max(100),
  title: z.string().max(100).optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  location: z.string().optional(),
  summary: z.string().max(2000).optional(),
  skills: z.array(z.string()).max(50),
  experiences: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      company: z.string(),
      startDate: z.string(),
      endDate: z.string(),
      description: z.string(),
    })
  ),
  education: z.array(
    z.object({
      id: z.string(),
      degree: z.string(),
      institution: z.string(),
      year: z.string(),
    })
  ),
  projects: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string(),
      link: z.string().url().optional().or(z.literal('')),
    })
  ),
});

export type CVFormValues = z.infer<typeof cvFormSchema>;
