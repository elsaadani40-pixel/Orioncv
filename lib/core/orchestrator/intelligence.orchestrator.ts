import { Trace } from "@/lib/core/observability/trace";

import { SemanticEngine } from "../semantic/services/semantic-engine";

import { ATSScoringEngine } from "../ats/services/ats-scoring.engine";

import { JobMatchingEngine } from "../matching/services/job-matching.engine";

import type {
  IntelligenceInput,
  IntelligenceResult,
} from "./types";

/**
 * ORION INTELLIGENCE ORCHESTRATOR V3
 * ----------------------------------
 * Responsibilities:
 * - pipeline coordination
 * - request lifecycle tracking
 * - strict contract enforcement
 * - deterministic execution
 * - observability integration
 */

export class IntelligenceOrchestrator {
  constructor(
    private readonly semanticEngine: SemanticEngine,

    private readonly atsEngine: ATSScoringEngine,

    private readonly matchEngine: JobMatchingEngine
  ) {}

  async execute(
    input: IntelligenceInput
  ): Promise<IntelligenceResult> {
    const startedAt = Date.now();

    const { requestId } = input.meta;

    // TRACE → ORCHESTRATOR START
    Trace.emit({
      requestId,

      layer: "orchestrator",

      status: "start",

      timestamp: startedAt,
    });

    try {
      /**
       * 1. SEMANTIC EXTRACTION
       */
const semantic = await this.semanticEngine.analyze({
  cvText: input.cvText,
  requestId: input.meta.requestId,
});        
      // TRACE → SEMANTIC SUCCESS
      Trace.emit({
        requestId,

        layer: "semantic",

        status: "success",

        timestamp: Date.now(),
      });

      /**
       * 2. ATS SCORING
       */
      const ats = this.atsEngine.score(
        semantic,
        input.job
      );

      // TRACE → ATS SUCCESS
      Trace.emit({
        requestId,

        layer: "ats",

        status: "success",

        timestamp: Date.now(),
      });

      /**
       * 3. JOB MATCHING
       */
      const match =
        this.matchEngine.match(
          semantic,
          input.job
        );

      // TRACE → MATCHING SUCCESS
      Trace.emit({
        requestId,

        layer: "matching",

        status: "success",

        timestamp: Date.now(),
      });

      const result: IntelligenceResult = {
        meta: input.meta,

        semantic,

        ats,

        match,
      };

      // TRACE → ORCHESTRATOR SUCCESS
      Trace.emit({
        requestId,

        layer: "orchestrator",

        status: "success",

        timestamp: Date.now(),

        meta: {
          latencyMs:
            Date.now() - startedAt,
        },
      });

      return result;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "UNKNOWN_ORCHESTRATOR_ERROR";

      // TRACE → ORCHESTRATOR ERROR
      Trace.emit({
        requestId,

        layer: "orchestrator",

        status: "error",

        timestamp: Date.now(),

        meta: {
          error: message,

          latencyMs:
            Date.now() - startedAt,
        },
      });

      throw new Error(
        `INTELLIGENCE_ORCHESTRATOR_FAILED: ${message}`
      );
    }
  }
}
