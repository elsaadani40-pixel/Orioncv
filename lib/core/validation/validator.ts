import { ZodSchema, ZodError } from "zod";

/* ------------------------------- */
/* ERROR MODEL (STANDARDIZED)     */
/* ------------------------------- */

export class ValidationException extends Error {
  public readonly code: string;
  public readonly issues?: unknown;

  constructor(message: string, code = "VALIDATION_ERROR", issues?: unknown) {
    super(message);

    this.code = code;
    this.issues = issues;
  }
}

/* ------------------------------- */
/* VALIDATOR CORE                 */
/* ------------------------------- */

export class Validator {
  static validate<T>(schema: ZodSchema<T>, data: unknown): T {
    const result = schema.safeParse(data);

    if (!result.success) {
      const error = result.error as ZodError;

      throw new ValidationException(
        "Validation failed",
        "INVALID_INPUT",
        this.formatIssues(error)
      );
    }

    return result.data;
  }

  /* ------------------------------- */
  /* FORMAT ZOD ERRORS              */
  /* ------------------------------- */

  private static formatIssues(error: ZodError) {
    return error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
      code: issue.code,
    }));
  }
}
