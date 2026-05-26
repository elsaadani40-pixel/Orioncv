import {
  ATSResult,
  ATSBreakdown,
} from "../contracts/ats.types";

import { SemanticProfile } from "../../semantic/contracts/semantic.types";

import { JobDescription } from "../../matching/contracts/job.types";

/**
 * ATS Scoring Engine V3 (Contract-Safe)
 * -------------------------------------
 * - strict contract compliance
 * - safe guards
 * - normalized scoring (0–1 internally)
 */

export class ATSScoringEngine {
  score(
    profile: SemanticProfile,
    job: JobDescription
  ): ATSResult {
    const profileSkills = this.normalizeList(
      profile?.skills?.map((s) => s.name)
    );

    const requiredSkills = this.normalizeList(
      job?.requirements?.skills
    );

    const matched: string[] = [];
    const missing: string[] = [];

    // 1. keyword matching (safe + normalized)
    for (const skill of requiredSkills) {
      if (profileSkills.has(skill)) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    }

    const keywordScore =
      requiredSkills.size === 0
        ? 0
        : matched.length / requiredSkills.size;

    // 2. skill score
    const skillScore = this.calculateSkillScore(
      profileSkills,
      requiredSkills
    );

    // 3. experience score
    const experienceScore =
      Array.isArray(profile?.experiences) &&
      profile.experiences.length > 0
        ? 0.8
        : 0.2;

    // 4. formatting score
    const formattingScore = this.calculateFormattingScore(
      profile?.rawText ?? ""
    );

    // 5. final weighted score (0–1)
    const finalScore =
      keywordScore * 0.4 +
      skillScore * 0.3 +
      experienceScore * 0.2 +
      formattingScore * 0.1;

    const breakdown: ATSBreakdown = {
      keywordMatch: keywordScore,
      skillMatch: skillScore,
      experienceMatch: experienceScore,
      formattingScore,
    };

    return {
      score: Math.round(finalScore * 100),

      breakdown,

      insights: {
        missingKeywords: missing,
        weakSkills: [],
        recommendations: this.buildRecommendations(
          missing,
          finalScore
        ),
      },

      version: "v1",
    };
  }

  /* ---------------- SAFE NORMALIZATION ---------------- */

  private normalizeList(
    input: unknown
  ): Set<string> {
    if (!Array.isArray(input)) return new Set();

    return new Set(
      input
        .filter(Boolean)
        .map((s) =>
          String(s).toLowerCase().trim()
        )
    );
  }

  /* ---------------- SKILL SCORE ---------------- */

  private calculateSkillScore(
    profileSkills: Set<string>,
    requiredSkills: Set<string>
  ): number {
    if (requiredSkills.size === 0) return 0;

    const matched = Array.from(requiredSkills).filter((s) =>
      profileSkills.has(s)
    );

    return matched.length / requiredSkills.size;
  }

  /* ---------------- FORMATTING SCORE ---------------- */

  private calculateFormattingScore(text: string): number {
    if (!text) return 0.2;

    const lower = text.toLowerCase();

    let score = 0.3;

    if (
      lower.includes("experience") ||
      lower.includes("education") ||
      lower.includes("skills")
    ) {
      score += 0.3;
    }

    if (text.length > 500) {
      score += 0.4;
    }

    return Math.min(1, score);
  }

  /* ---------------- RECOMMENDATIONS ---------------- */

  private buildRecommendations(
    missing: string[],
    score: number
  ): string[] {
    const recs: string[] = [];

    if (score < 0.7) {
      recs.push(
        "Improve keyword alignment with job description"
      );
    }

    if (missing.length > 0) {
      recs.push(
        `Add missing skills: ${missing.slice(0, 5).join(", ")}`
      );
    }

    if (score > 0.85) {
      recs.push("Strong ATS compatibility - ready for applications");
    }

    return recs;
  }
}
