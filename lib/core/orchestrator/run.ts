import { createAIRuntime } from "@/lib/core/ai/create-runtime";
import { IntelligenceOrchestrator } from "./intelligence.orchestrator";

import { SemanticEngine } from "../semantic/services/semantic-engine";
import { ATSScoringEngine } from "../ats/services/ats-scoring.engine";
import { JobMatchingEngine } from "../matching/services/job-matching.engine";

/**
 * ORION ORCHESTRATOR FACTORY V3
 * -----------------------------
 * Single composition root for AI system
 * Designed for future DI container migration
 */

type OrchestratorDependencies = {
  semantic?: SemanticEngine;
  ats?: ATSScoringEngine;
  match?: JobMatchingEngine;
};

export function createOrchestrator(
  deps?: OrchestratorDependencies
) {
  const aiRuntime = createAIRuntime();

  const semantic =
    deps?.semantic ??
    new SemanticEngine(aiRuntime);

  const ats =
    deps?.ats ?? new ATSScoringEngine();

  const match =
    deps?.match ?? new JobMatchingEngine();

  return new IntelligenceOrchestrator(
    semantic,
    ats,
    match
  );
}
