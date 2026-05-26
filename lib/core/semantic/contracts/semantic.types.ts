/**
 * SEMANTIC CONTRACTS V3 (HARDENED CORE)
 * -------------------------------------
 * True SSOT for Career Intelligence System
 */

/* ---------------- BRAND TYPES ---------------- */

/**
 * Confidence is strictly normalized (0..1)
 * NOTE: runtime must enforce bounds
 */
export type Confidence = number;

/**
 * Strong ID contract (namespaced future-proof)
 * Format: semantic_<uuid>
 */
export type SemanticId = `semantic_${string}`;

/* ---------------- SKILL ---------------- */

export type ExtractedSkill = Readonly<{
  id: SemanticId;

  name: string;

  confidence: Confidence;

  source: "explicit" | "inferred";

  normalizedName?: string;
}>;

/* ---------------- EXPERIENCE ---------------- */

export type WorkExperienceSignal = Readonly<{
  id: SemanticId;

  title?: string;

  industry?: string;

  responsibilities: ReadonlyArray<string>;

  extractedSkills: ReadonlyArray<ExtractedSkill>;

  confidence: Confidence;

  metadata?: {
    source?: "ai" | "user" | "inferred";

    weight?: number;
  };
}>;

/* ---------------- PROFILE ---------------- */

export type SemanticProfile = Readonly<{
  id: SemanticId;

  rawText: string;

  skills: ReadonlyArray<ExtractedSkill>;

  experiences: ReadonlyArray<WorkExperienceSignal>;

  overallConfidence: Confidence;

  createdAt: string;

  updatedAt?: string;

  version: "v3";

  metadata?: {
    model?: string;

    pipelineVersion?: string;
  };
}>;

/* ---------------- VALIDATION ---------------- */

export type SemanticValidationResult = Readonly<{
  valid: boolean;

  errors: ReadonlyArray<string>;

  warnings?: ReadonlyArray<string>;
}>;

/* ---------------- CONTRACT RULE ---------------- */

/**
 * HARD RULE:
 * All semantic engines MUST:
 * - output normalized Confidence (0..1)
 * - use SemanticId format
 * - never extend core structure outside metadata
 */
export type SemanticContract = SemanticProfile;
