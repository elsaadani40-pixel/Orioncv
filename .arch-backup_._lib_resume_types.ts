export type Resume = {
  id: string;
  userId: string;

  personal: {
    fullName: string;
    email: string;
    phone?: string;
    title?: string;
    location?: string;
  };

  summary: string;

  experience: {
    company: string;
    role: string;
    startDate: string;
    endDate?: string;
    achievements: string[];
  }[];

  education: {
    school: string;
    degree: string;
    field: string;
    year: string;
  }[];

  skills: string[];

  updatedAt: string;
};
