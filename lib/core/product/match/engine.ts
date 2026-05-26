import { MatchInput, MatchResult } from "./types";

export class JobMatchEngine {
  match(input: MatchInput): MatchResult {
    const { resumeSkills, job } = input;

    const jobSkills = job.requiredSkills.map((s) =>
      s.toLowerCase()
    );

    const resumeSet = new Set(
      resumeSkills.map((s) => s.toLowerCase())
    );

    const matchedSkills = jobSkills.filter((s) =>
      resumeSet.has(s)
    );

    const missingSkills = jobSkills.filter(
      (s) => !resumeSet.has(s)
    );

    const score = this.calculateScore(
      matchedSkills.length,
      jobSkills.length
    );

    return {
      score,

      matchedSkills,
      missingSkills,

      strengthMatch:
        matchedSkills.length > 2
          ? ["Strong overlap with job requirements"]
          : ["Partial match only"],

      weaknessMatch:
        missingSkills.length > 0
          ? ["Missing key job skills"]
          : [],

      explanation: this.buildExplanation(
        matchedSkills,
        missingSkills,
        score
      ),

      actionPlan: this.buildActionPlan(
        missingSkills
      ),
    };
  }

  private calculateScore(
    matched: number,
    total: number
  ): number {
    if (total === 0) return 0;
    return Math.round((matched / total) * 100);
  }

  private buildExplanation(
    matched: string[],
    missing: string[],
    score: number
  ): string {
    return `
You match ${matched.length} required skills.
You are missing ${missing.length} skills.
Overall fit score is ${score}%.

This indicates ${
      score > 70
        ? "strong alignment"
        : score > 40
        ? "moderate alignment"
        : "weak alignment"
    } with the role.
    `.trim();
  }

  private buildActionPlan(
    missing: string[]
  ): string[] {
    return missing.map(
      (skill) =>
        `Learn or improve: ${skill}`
    );
  }
}
