export type TraceStatus = "start" | "success" | "error";

export type TraceEvent = Readonly<{
  requestId: string;
  layer: "api" | "orchestrator" | "semantic" | "ats" | "matching";
  status: TraceStatus;
  timestamp: number;
  meta?: Record<string, unknown>;
}>;

/**
 * ORION TRACE SYSTEM V3
 * ---------------------
 * Request-scoped tracing (no global shared state)
 */

export class Trace {
  private static store: Map<string, TraceEvent[]> = new Map();

  /**
   * Add event to specific request trace
   */
  static emit(event: TraceEvent): void {
    const existing = this.store.get(event.requestId) || [];

    this.store.set(event.requestId, [...existing, event]);

    // V1 logging layer
    console.log("[TRACE]", JSON.stringify(event));
  }

  /**
   * Get trace for single request
   */
  static get(requestId: string): TraceEvent[] {
    return this.store.get(requestId) || [];
  }

  /**
   * Clear trace for specific request
   */
  static clear(requestId: string): void {
    this.store.delete(requestId);
  }

  /**
   * (Optional) debug all traces
   */
  static getAll(): Map<string, TraceEvent[]> {
    return new Map(this.store);
  }
}
