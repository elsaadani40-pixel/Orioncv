export type JobInput = {
  title: string;
  description: string;
  requiredSkills: string[];
};

export type MatchInput = {
  resumeSkills: string[];
  resumeExperience: string[];
  job: JobInput;
};

export type MatchResult = {
  score: number; // 0 - 100

  matchedSkills: string[];
  missingSkills: string[];

  strengthMatch: string[];
  weaknessMatch: string[];

  explanation: string;

  actionPlan: string[];
};
