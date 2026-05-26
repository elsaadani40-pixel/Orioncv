import { Resume } from "./types";

export function calculateCompleteness(resume: Resume) {
  let score = 0;

  if (resume.personal.fullName) score += 10;
  if (resume.summary) score += 15;
  if (resume.experience.length > 0) score += 30;
  if (resume.education.length > 0) score += 20;
  if (resume.skills.length > 0) score += 25;

  return score; // 0 → 100
}

export function suggestImprovements(resume: Resume) {
  const suggestions: string[] = [];

  if (!resume.summary) {
    suggestions.push("Add a professional summary to improve ATS ranking");
  }

  if (resume.experience.length === 0) {
    suggestions.push("Add work experience with achievements");
  }

  if (resume.skills.length < 5) {
    suggestions.push("Add more technical and soft skills");
  }

  return suggestions;
}
