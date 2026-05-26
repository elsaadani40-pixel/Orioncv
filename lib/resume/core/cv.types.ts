export interface CVData {
  personal: PersonalInfo;
  summary?: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  projects?: Project[];
  languages?: Language[];
  certifications?: Certification[];
}

export interface PersonalInfo {
  fullName: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  photo?: string; // حقل الصورة الشخصية الجديد
}

export interface Skill {
  name: string;
  level?: number;
  category?: string;
}

export interface Experience {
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

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies?: string[];
  link?: string;
  startDate?: string;
  endDate?: string;
}

export interface Language {
  name: string;
  proficiency: 'basic' | 'conversational' | 'professional' | 'native';
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}
