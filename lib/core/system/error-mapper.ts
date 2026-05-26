import { AppError } from "./errors";

type APIErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    severity: string;
    requestId?: string;
    details?: unknown;
  };
};

function getHttpStatus(code: string): number {
  switch (code) {
    case "UNAUTHORIZED":
      return 401;

    case "BAD_REQUEST":
    case "VALIDATION_ERROR":
      return 400;

    case "NOT_FOUND":
      return 404;

    case "EXTERNAL_SERVICE_ERROR":
      return 502;

    default:
      return 500;
  }
}

export function mapError(
  err: unknown,
  requestId?: string
): {
  response: APIErrorResponse;
  status: number;
} {
  // =========================
  // Known AppError
  // =========================
  if (err instanceof AppError) {
    return {
      status: getHttpStatus(err.code),

      response: {
        success: false,
        error: {
          code: err.code,
          message: err.message,
          severity: err.severity,
          requestId,
          details: err.metadata || undefined,
        },
      },
    };
  }

  // =========================
  // Unknown system failure
  // =========================
  return {
    status: 500,

    response: {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Unexpected system failure",
        severity: "critical",
        requestId,
      },
    },
  };
}
