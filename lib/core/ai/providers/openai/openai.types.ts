/**
 * OpenAI Provider Internal Types (V3 Runtime Layer)
 * This file isolates SDK-specific types from core AI contracts
 */

import type { AIMessageRole } from "../../contracts/ai-provider";

/**
 * OpenAI Chat Message Shape (SDK-safe abstraction)
 */
export type OpenAIChatMessage = Readonly<{
  role: AIMessageRole;
  content: string;
}>;

/**
 * OpenAI Chat Completion Request Payload (normalized)
 */
export type OpenAIChatRequest = Readonly<{
  model: string;

  messages: ReadonlyArray<OpenAIChatMessage>;

  temperature?: number;

  max_tokens?: number;

  top_p?: number;

  presence_penalty?: number;

  frequency_penalty?: number;

  request_timeout_ms?: number;
}>;

/**
 * Raw OpenAI SDK Response (minimal projection)
 * We never depend on full SDK shape in business logic
 */
export type OpenAIChatResponse = Readonly<{
  id: string;

  model: string;

  choices: ReadonlyArray<{
    message?: {
      role: string;
      content?: string | null;
    };

    finish_reason?: "stop" | "length" | "content_filter" | null;
  }>;

  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  } | null;
}>;

/**
 * OpenAI Execution Metadata (provider-level observability)
 */
export type OpenAIExecutionMetadata = Readonly<{
  provider: "openai";

  model: string;

  latencyMs: number;

  requestId: string;
}>;

/**
 * OpenAI Normalized Output (before mapping to core AIResponse)
 */
export type OpenAINormalizedResult = Readonly<{
  id: string;

  content: string;

  usage: {
    promptTokens: number;

    completionTokens: number;

    totalTokens: number;
  };

  metadata: OpenAIExecutionMetadata;

  finishReason: "stop" | "length" | "content_filter" | "error";
}>;
