import OpenAI from "openai";

import {
  AIProvider,
  AIRequest,
  AIResult,
} from "../../contracts/ai-provider";

import { AI_RUNTIME_CONFIG } from "../../runtime/ai-runtime-config";

/**
 * OpenAI Provider (V3 Production Grade)
 * Fully safe, observable, and runtime-controlled adapter
 */

export class OpenAIProvider implements AIProvider {
  name = "openai" as const;

  private client: OpenAI;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error(
        "OPENAI_API_KEY is missing (critical runtime failure)"
      );
    }

    this.client = new OpenAI({
      apiKey,
    });
  }

  async generate(request: AIRequest): Promise<AIResult> {
    const start = Date.now();

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, request.timeoutMs ?? AI_RUNTIME_CONFIG.timeoutMs);

    try {
      const res =
        await this.client.chat.completions.create(
          {
            model: "gpt-4o-mini",

            messages: request.messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),

            temperature:
              request.temperature ??
              AI_RUNTIME_CONFIG.temperature,

            max_tokens:
              request.maxTokens ??
              AI_RUNTIME_CONFIG.maxTokens,
          },
          {
            signal: controller.signal,
          }
        );

      clearTimeout(timeout);

      const choice = res.choices?.[0];

      const content = choice?.message?.content;

      if (!content) {
        return {
          success: false,
          error: {
            code: "EMPTY_RESPONSE",
            message: "OpenAI returned empty content",
            retryable: true,
          },
        };
      }

      return {
        success: true,
        data: {
          id: res.id,

          content,

          usage: {
            promptTokens: res.usage?.prompt_tokens ?? 0,

            completionTokens:
              res.usage?.completion_tokens ?? 0,

            totalTokens:
              res.usage?.total_tokens ?? 0,
          },

          metadata: {
            provider: "openai",

            model: res.model,

            latencyMs: Date.now() - start,
          },
        },
      };
    } catch (err: unknown) {
      clearTimeout(timeout);

      const isAbort =
        err instanceof Error &&
        err.name === "AbortError";

      return {
        success: false,
        error: {
          code: isAbort
            ? "TIMEOUT_ERROR"
            : "OPENAI_PROVIDER_ERROR",

          message:
            err instanceof Error
              ? err.message
              : "Unknown OpenAI error",

          retryable: true,
        },
      };
    }
  }
}
