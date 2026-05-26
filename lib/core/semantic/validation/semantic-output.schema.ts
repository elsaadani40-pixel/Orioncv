import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                               PRIMITIVES                                   */
/* -------------------------------------------------------------------------- */

const ConfidenceSchema = z
  .union([
    z.number(),
    z.string(),
  ])
  .transform((val) => {
    const num = Number(val);

    if (isNaN(num)) return 0;

    return Math.min(1, Math.max(0, num));
  });

const NonEmptyString = z
  .string()
  .transform((v) =>
    v?.trim?.() ?? ""
  )
  .refine((v) => v.length > 0, {
    message:
      "Empty string not allowed",
  });

const SkillSourceSchema = z
  .enum([
    "explicit",
    "inferred",
  ])
  .catch("inferred");

/* -------------------------------------------------------------------------- */
/*                             EXTRACTED SKILL                                */
/* -------------------------------------------------------------------------- */

export const ExtractedSkillSchema =
  z.object({
    id: NonEmptyString,

    name: NonEmptyString.transform(
      (v) =>
        v.toLowerCase()
    ),

    confidence:
      ConfidenceSchema,

    source:
      SkillSourceSchema,
  });

/* -------------------------------------------------------------------------- */
/*                        WORK EXPERIENCE SIGNAL                              */
/* -------------------------------------------------------------------------- */

export const WorkExperienceSchema =
  z.object({
    id: NonEmptyString,

    title:
      NonEmptyString.optional(),

    industry:
      NonEmptyString.optional(),

    responsibilities: z
      .array(
        NonEmptyString
      )
      .default([]),

    extractedSkills: z
      .array(
        ExtractedSkillSchema
      )
      .default([]),

    confidence:
      ConfidenceSchema,
  });

/* -------------------------------------------------------------------------- */
/*                            AI OUTPUT ROOT                                  */
/* -------------------------------------------------------------------------- */

export const SemanticAIOutputSchema =
  z.object({
    skills: z
      .array(
        ExtractedSkillSchema
      )
      .default([]),

    experiences: z
      .array(
        WorkExperienceSchema
      )
      .default([]),

    overallConfidence:
      ConfidenceSchema,
  });
