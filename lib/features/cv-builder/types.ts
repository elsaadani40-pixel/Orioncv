import { CVData } from '@/lib/resume/core/cv.types';

export interface CVFormData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experiences: Array<{
    id: string;
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    year: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    description: string;
    link?: string;
  }>;
}

export interface ExportOptions {
  fullName: string;
}

export interface SaveResult {
  success: boolean;
  slug?: string;
  error?: string;
}
