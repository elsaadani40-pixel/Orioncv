export type ErrorCode =
  | "UNAUTHORIZED"
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "EXTERNAL_SERVICE_ERROR"
  | "INTERNAL_ERROR";

export type ErrorSeverity =
  | "low"
  | "medium"
  | "high"
  | "critical";

export type ErrorMetadata = Record<
  string,
  unknown
>;

export class AppError extends Error {
  code: ErrorCode;
  severity: ErrorSeverity;
  metadata?: ErrorMetadata;
  isOperational: boolean;

  constructor(params: {
    code: ErrorCode;
    message: string;
    severity?: ErrorSeverity;
    metadata?: ErrorMetadata;
    isOperational?: boolean;
  }) {
    super(params.message);

    this.name = "AppError";

    this.code = params.code;

    this.severity =
      params.severity || "medium";

    this.metadata = params.metadata;

    this.isOperational =
      params.isOperational ?? true;

    Error.captureStackTrace?.(this, this.constructor);
  }
}
