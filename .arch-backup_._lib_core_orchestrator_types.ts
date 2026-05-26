export type OrchestratorInput = {
  resumeText: string;
  job?: {
    title: string;
    description: string;
    requiredSkills: string[];
  };
  experienceLevel: "junior" | "mid" | "senior";
};

export type OrchestratorResult = {
  resume: any;
  match?: any;
  career?: any;

  summary: string;
  nextAction: string;
};
