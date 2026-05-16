import { Resume } from "@/lib/resume/types";

export function analyzeResume(resume: Resume) {
  return {
    score: calculateScore(resume),
    improvements: generateSuggestions(resume),
    rewrittenSummary: improveSummary(resume.summary),
  };
}

function calculateScore(resume: Resume): number {
  let score = 0;

  if (resume.personal.fullName) score += 10;
  if (resume.summary) score += 20;
  if (resume.experience.length > 0) score += 30;
  if (resume.skills.length >= 5) score += 20;
  if (resume.education.length > 0) score += 20;

  return score;
}

function generateSuggestions(resume: Resume): string[] {
  const suggestions: string[] = [];

  if (!resume.summary) {
    suggestions.push("Add a strong professional summary using impact-driven language");
  }

  if (resume.experience.length === 0) {
    suggestions.push("Add work experience with measurable achievements (numbers, impact)");
  }

  if (resume.skills.length < 5) {
    suggestions.push("Expand skills section (technical + soft skills)");
  }

  return suggestions;
}

function improveSummary(summary: string): string {
  if (!summary) return "";

  return `Impact-driven professional with proven experience. ${summary}`;
}
