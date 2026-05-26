import { AppError } from "../system/errors";
import { OrchestratorInputV3, ExperienceLevel, UserRole } from "./types";

// =========================
// TYPE GUARD HELPERS
// =========================

function isString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function isEnum<T extends object>(
  enumObj: T,
  value: unknown
): boolean {
  return Object.values(enumObj as any).includes(value);
}

// =========================
// MAIN VALIDATOR (STRICT + SAFE)
// =========================

export function validateOrchestratorInput(
  input: unknown
): OrchestratorInputV3 {
  if (!input || typeof input !== "object") {
    throw new AppError({
      code: "BAD_REQUEST",
      message: "Invalid payload structure",
      severity: "high",
    });
  }

  const data = input as any;

  // =========================
  // CONTEXT VALIDATION
  // =========================

  if (!isString(data?.context?.identityId)) {
    throw new AppError({
      code: "UNAUTHORIZED",
      message: "Invalid or missing identityId",
      severity: "critical",
    });
  }

  if (!isString(data?.context?.workspaceId)) {
    throw new AppError({
      code: "UNAUTHORIZED",
      message: "Invalid or missing workspaceId",
      severity: "critical",
    });
  }

  if (!isEnum(UserRole, data?.context?.role)) {
    throw new AppError({
      code: "BAD_REQUEST",
      message: "Invalid user role",
      severity: "high",
    });
  }

  // =========================
  // PAYLOAD VALIDATION
  // =========================

  if (!isString(data?.input?.resumeText)) {
    throw new AppError({
      code: "BAD_REQUEST",
      message: "resumeText is required",
      severity: "medium",
    });
  }

  if (
    data?.input?.experienceLevel &&
    !isEnum(ExperienceLevel, data.input.experienceLevel)
  ) {
    throw new AppError({
      code: "BAD_REQUEST",
      message: "Invalid experience level",
      severity: "medium",
    });
  }

  // =========================
  // SAFE RETURN (IMMUTABLE CONTRACT)
  // =========================

  const validated: OrchestratorInputV3 = {
    version: "v3",
    context: {
      identityId: data.context.identityId,
      workspaceId: data.context.workspaceId,
      role: data.context.role,
    },
    payload: {
      resumeText: data.input.resumeText,
      job: data.input.job,
      experienceLevel: data.input.experienceLevel,
    },
  };

  return Object.freeze(validated);
}
