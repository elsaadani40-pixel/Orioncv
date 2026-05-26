import { Validator, ValidationException } from "@/lib/core/validation/validator";

import { Trace } from "@/lib/core/observability/trace";

import {
  SemanticAIOutputSchema,
} from "./semantic-output.schema";

export class SemanticOutputValidator {
  static validate(
    data: unknown,
    context?: {
      requestId?: string;
    }
  ) {
    try {
      const result =
        Validator.validate(
          SemanticAIOutputSchema,
          data
        );

      // TRACE → validation success
      if (context?.requestId) {
        Trace.emit({
          requestId: context.requestId,
          layer: "semantic",
          status: "success",
          timestamp: Date.now(),
          meta: {
            type: "validation_success",
          },
        });
      }

      return result;
    } catch (error) {
      // TRACE → validation failure
      if (context?.requestId) {
        Trace.emit({
          requestId: context.requestId,
          layer: "semantic",
          status: "error",
          timestamp: Date.now(),
          meta: {
            type: "validation_failed",
            error:
              error instanceof Error
                ? error.message
                : "Unknown error",
          },
        });
      }

      // normalize error type
      if (error instanceof ValidationException) {
        throw error;
      }

      throw new ValidationException(
        "SEMANTIC_VALIDATION_FAILED",
        [
          {
            path: "root",
            message:
              error instanceof Error
                ? error.message
                : "Invalid semantic output",
          },
        ]
      );
    }
  }
}
