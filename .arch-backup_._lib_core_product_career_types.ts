export type CareerInput = {
  currentSkills: string[];
  targetRole: string;
  experienceLevel: "junior" | "mid" | "senior";
  jobGaps: string[];
};

export type CareerRoadmapStep = {
  title: string;
  description: string;
  duration: string;
  skills: string[];
  actions: string[];
};

export type CareerPlan = {
  currentLevel: string;
  targetLevel: string;

  strengths: string[];
  weaknesses: string[];

  roadmap: CareerRoadmapStep[];

  prioritySkills: string[];
};
