export type ResumeInput = {
  rawText: string;
};

export type ExtractedResume = {
  name?: string;
  title?: string;
  skills: string[];
  experience: string[];
};

export type ResumeAnalysis = {
  score: number; // 0 - 100
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
};
