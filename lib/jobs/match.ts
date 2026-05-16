import { Resume } from "@/lib/resume/types";

export function matchResumeToJob(resume: Resume, jobDescription: string) {
  const resumeText = buildResumeText(resume);

  const score = calculateMatchScore(resumeText, jobDescription);
  const missingSkills = findMissingSkills(resume, jobDescription);

  return {
    score, // 0 - 100
    missingSkills,
    suggestions: generateSuggestions(missingSkills),
  };
}

function buildResumeText(resume: Resume): string {
  return `
  ${resume.personal.title}
  ${resume.summary}
  ${resume.skills.join(" ")}
  ${resume.experience.map(e => e.role + " " + e.achievements.join(" ")).join(" ")}
  `;
}

function calculateMatchScore(resumeText: string, job: string): number {
  const resumeWords = resumeText.toLowerCase().split(" ");
  const jobWords = job.toLowerCase().split(" ");

  const matched = jobWords.filter(word => resumeWords.includes(word));

  return Math.min(100, Math.round((matched.length / jobWords.length) * 100));
}

function findMissingSkills(resume: Resume, job: string): string[] {
  const resumeSkills = new Set(resume.skills.map(s => s.toLowerCase()));
  const jobWords = job.toLowerCase().split(" ");

  return jobWords.filter(word =>
    word.length > 3 && !resumeSkills.has(word)
  );
}

function generateSuggestions(missing: string[]): string[] {
  return missing.slice(0, 5).map(s =>
    `Consider adding "${s}" to improve job match`
  );
}
