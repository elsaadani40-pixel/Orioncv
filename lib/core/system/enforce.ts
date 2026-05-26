import { AppError } from "./errors";

/**
 * ORION ARCHITECTURE ENFORCEMENT LAYER V3
 * --------------------------------------
 * Runtime guard for system boundaries
 */

export type SystemLayer =
  | "api"
  | "orchestrator"
  | "semantic"
  | "ats"
  | "matching"
  | "system";

type AccessMatrix = Record<SystemLayer, SystemLayer[]>;

/**
 * HARD ARCHITECTURE RULES (REAL ENFORCEMENT)
 */
const ACCESS_MATRIX: AccessMatrix = {
  api: ["orchestrator"],
  orchestrator: ["semantic", "ats", "matching"],
  semantic: [],
  ats: [],
  matching: [],
  system: [],
};

export class ArchitectureEnforcer {
  /**
   * Enforces runtime access rules between system layers
   */
  static assertAccess(
    source: SystemLayer,
    target: SystemLayer
  ): void {
    const allowed = ACCESS_MATRIX[source];

    if (!allowed?.includes(target)) {
      throw new AppError({
        code: "ARCHITECTURE_VIOLATION",
        message: `${source} is not allowed to access ${target}`,
        retryable: false,
      });
    }
  }

  /**
   * Optional helper for debugging violations
   */
  static describe(): AccessMatrix {
    return ACCESS_MATRIX;
  }
}
