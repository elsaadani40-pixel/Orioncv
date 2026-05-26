import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                               SHARED PRIMITIVES                            */
/* -------------------------------------------------------------------------- */

const NonEmptyStringSchema = z
  .string()
  .trim()
  .min(1);

const VersionSchema = z.enum(["v1"]);

/* -------------------------------------------------------------------------- */
/*                                REQUEST META                                */
/* -------------------------------------------------------------------------- */

export const RequestMetaSchema = z
  .object({
    requestId:
      NonEmptyStringSchema,

    timestamp: z
      .string()
      .datetime(),

    version: VersionSchema,
  })
  .strict();

/* -------------------------------------------------------------------------- */
/*                              JOB REQUIREMENTS                              */
/* -------------------------------------------------------------------------- */

export const JobRequirementsSchema =
  z
    .object({
      skills: z
        .array(
          NonEmptyStringSchema
        )
        .max(200),
    })
    .strict();

/* -------------------------------------------------------------------------- */
/*                                 JOB INPUT                                  */
/* -------------------------------------------------------------------------- */

export const JobSchema = z
  .object({
    id: NonEmptyStringSchema,

    title:
      NonEmptyStringSchema,

    description:
      NonEmptyStringSchema,

    requirements:
      JobRequirementsSchema,
  })
  .strict();

/* -------------------------------------------------------------------------- */
/*                           INTELLIGENCE INPUT                               */
/* -------------------------------------------------------------------------- */

export const IntelligenceInputSchema =
  z
    .object({
      meta:
        RequestMetaSchema,

      cvText:
        NonEmptyStringSchema
          .max(50000),

      job: JobSchema,
    })
    .strict();

/* -------------------------------------------------------------------------- */
/*                                DTO TYPES                                   */
/* -------------------------------------------------------------------------- */

export type RequestMetaDTO =
  Readonly<
    z.infer<
      typeof RequestMetaSchema
    >
  >;

export type JobDTO =
  Readonly<
    z.infer<typeof JobSchema>
  >;

export type IntelligenceInputDTO =
  Readonly<
    z.infer<
      typeof IntelligenceInputSchema
    >
  >;
