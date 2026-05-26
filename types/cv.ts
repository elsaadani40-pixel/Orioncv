export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface CVData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  templateId: number;
}

export interface CoverLetterData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  jobTitle: string;
  skills: string[];
  relevantExperience: string;
  customMessage: string;
  templateId: number;
}

export interface DashboardStats {
  totalCVs: number;
  avgATSScore: number;
  lastActive: string | null;
  activityLabels: string[];
  activityData: number[];
  scoreRanges: Record<string, number>;
  recommendations: string[];
}
