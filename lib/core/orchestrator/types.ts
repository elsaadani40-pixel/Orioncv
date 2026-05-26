import type {
  SemanticProfile,
} from "../semantic/contracts/semantic.types";

import type {
  ATSResult,
} from "../ats/contracts/ats.types";

import type {
  MatchResult,
  JobDescription,
} from "../matching/contracts/job.types";

/**
 * SYSTEM VERSION CONTRACT
 * -----------------------
 * Shared across orchestration layer.
 */
export type SystemVersion = "v1";

/**
 * REQUEST META CONTRACT
 * ---------------------
 * Distributed request context
 * propagated across the entire pipeline.
 */
export type RequestMeta = Readonly<{
  requestId: string;

  timestamp: string;

  version: SystemVersion;
}>;

/**
 * INTELLIGENCE INPUT CONTRACT
 * ---------------------------
 * Single orchestrator entry contract.
 */
export type IntelligenceInput = Readonly<{
  meta: RequestMeta;

  cvText: string;

  job: JobDescription;
}>;

/**
 * INTELLIGENCE OUTPUT CONTRACT
 * ----------------------------
 * Stable deterministic response shape.
 */
export type IntelligenceResult = Readonly<{
  meta: RequestMeta;

  semantic: SemanticProfile;

  ats: ATSResult;

  match: MatchResult;
}>;
