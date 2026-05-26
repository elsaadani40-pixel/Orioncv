import { ExtractedResume, ResumeAnalysis } from "../types";

export type AIEnhancementInput = {
  resume: ExtractedResume;
  analysis: ResumeAnalysis;
};

export type AIEnhancedOutput = {
  improvedSummary: string;

  optimizedSkills: string[];

  atsTips: string[];

  careerAdvice: string[];

  rewrittenProfile: string;
};
