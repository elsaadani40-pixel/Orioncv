import { AppError } from "./errors";

/**
 * ORION ARCHITECTURE BOUNDARY GUARD V3
 * ------------------------------------
 * Enforces strict access control between layers
 */

export type SystemLayer =
  | "api"
  | "orchestrator"
  | "semantic"
  | "ats"
  | "matching"
  | "system";

export class OrchestratorBoundary {
  private static readonly ALLOWED_ACCESS: Record<
    SystemLayer,
    SystemLayer[]
  > = {
    api: ["orchestrator"],
    orchestrator: ["semantic", "ats", "matching"],
    semantic: [],
    ats: [],
    matching: [],
    system: [],
  };

  static assertAccess(
    source: SystemLayer,
    target: SystemLayer
  ): void {
    const allowedTargets =
      this.ALLOWED_ACCESS[source] ?? [];

    if (!allowedTargets.includes(target)) {
      throw new AppError({
        code: "ARCHITECTURE_VIOLATION",
        message: `${source} is not allowed to access ${target}`,
        retryable: false,
      });
    }
  }
}
