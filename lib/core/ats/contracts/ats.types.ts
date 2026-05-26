import { SemanticProfile } from "../../semantic/contracts/semantic.types";

/**
 * ATS Score Value (strict 0–100 range)
 */
export type ATSScore = number;

/**
 * Normalized sub-score (0–1 internal precision)
 */
export type NormalizedScore = number;

/**
 * ATS Breakdown (extensible + strict range)
 */
export type ATSBreakdown = Readonly<{
  keywordMatch: NormalizedScore;
  skillMatch: NormalizedScore;
  experienceMatch: NormalizedScore;
  formattingScore: NormalizedScore;
  semanticRelevance?: NormalizedScore; // future AI layer hook
}>;

/**
 * Missing analysis layer
 */
export type ATSInsight = Readonly<{
  missingKeywords: ReadonlyArray<string>;
  weakSkills: ReadonlyArray<string>;
  recommendations: ReadonlyArray<string>;
}>;

/**
 * Final ATS Result (production contract)
 */
export type ATSResult = Readonly<{
  score: ATSScore; // 0–100 final output

  breakdown: ATSBreakdown;

  insights: ATSInsight;

  profileId?: string;

  jobId?: string;

  version: "v1";
}>;
