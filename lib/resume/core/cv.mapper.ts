import { CVData, Language, Certification } from './cv.types';

interface RawFormData {
  fullName?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  photo?: string; // حقل الصورة من النموذج
  summary?: string;
  skills?: string[];
  experiences?: Array<{
    id: string;
    title: string;
    company: string;
    location?: string;
    startDate: string;
    endDate?: string;
    description: string;
  }>;
  education?: Array<{
    id: string;
    degree: string;
    institution: string;
    location?: string;
    startDate: string;
    endDate?: string;
    description?: string;
  }>;
  projects?: Array<{
    id: string;
    name: string;
    description: string;
    technologies?: string[];
    link?: string;
  }>;
  languages?: Array<{ name: string; proficiency: Language['proficiency'] }>;
  certifications?: Array<{ name: string; issuer: string; date: string; link?: string }>;
}

export class CVMapper {
  static fromFormData(formData: RawFormData): CVData {
    return {
      personal: {
        fullName: formData.fullName || '',
        title: formData.title || '',
        email: formData.email || '',
        phone: formData.phone || '',
        location: formData.location || '',
        website: formData.website || '',
        linkedin: formData.linkedin || '',
        github: formData.github || '',
        photo: formData.photo || '', // تمرير الصورة الشخصية
      },
      summary: formData.summary || '',
      skills: (formData.skills || []).map(name => ({ name, level: 80 })),
      experience: (formData.experiences || []).map(exp => ({
        id: exp.id,
        title: exp.title,
        company: exp.company,
        location: exp.location,
        startDate: exp.startDate,
        endDate: exp.endDate,
        current: !exp.endDate,
        description: exp.description,
        achievements: [],
      })),
      education: (formData.education || []).map(edu => ({
        id: edu.id,
        degree: edu.degree,
        institution: edu.institution,
        location: edu.location,
        startDate: edu.startDate,
        endDate: edu.endDate,
        current: !edu.endDate,
        description: edu.description,
      })),
      projects: (formData.projects || []).map(proj => ({
        id: proj.id,
        name: proj.name,
        description: proj.description,
        technologies: proj.technologies,
        link: proj.link,
      })),
      languages: formData.languages?.map(lang => ({
        name: lang.name,
        proficiency: lang.proficiency,
      })),
      certifications: formData.certifications?.map(cert => ({
        name: cert.name,
        issuer: cert.issuer,
        date: cert.date,
        link: cert.link,
      })),
    };
  }
}
