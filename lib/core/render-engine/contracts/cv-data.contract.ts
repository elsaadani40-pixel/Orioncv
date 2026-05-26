/**
 * Pure CV data structure (JSON-compatible)
 */
export interface CVData {
  personal: {
    fullName: string;
    title: string;
    email?: string;
    phone?: string;
    location?: string;
    summary?: string;
    photo?: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  languages?: LanguageItem[];
  projects?: ProjectItem[];
  certificates?: CertificateItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  startDate?: string;
  endDate?: string;
  gpa?: string;
  description?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: 'native' | 'fluent' | 'professional' | 'basic';
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface CertificateItem {
  name: string;
  issuer: string;
  date?: string;
  link?: string;
}
