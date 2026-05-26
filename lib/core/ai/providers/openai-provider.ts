import OpenAI from "openai";
import { AIProvider, AIRequest, AIResult } from "../contracts/ai-provider";
import { AI_RUNTIME_CONFIG } from "../runtime/ai-runtime-config";
import { AppError } from "@/lib/core/system/errors";

export class OpenAIProvider implements AIProvider {
  readonly name = "openai" as const;
  private client: OpenAI;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new AppError({
        code: "INTERNAL_ERROR",
        message: "OPENAI_API_KEY is missing",
        severity: "critical",
      });
    }
    this.client = new OpenAI({ apiKey });
  }

  async generate(request: AIRequest): Promise<AIResult> {
    const start = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), request.timeoutMs || AI_RUNTIME_CONFIG.timeoutMs);

    try {
      const response = await this.client.chat.completions.create(
        {
          model: "gpt-4o-mini",
          temperature: request.temperature ?? AI_RUNTIME_CONFIG.temperature,
          max_tokens: request.maxTokens ?? AI_RUNTIME_CONFIG.maxTokens,
          response_format: request.responseFormat,
          messages: request.messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        },
        { signal: controller.signal }
      );

      clearTimeout(timeout);
      const choice = response.choices[0];
      if (!choice?.message?.content) {
        return {
          success: false,
          error: {
            code: "NO_CONTENT",
            message: "OpenAI returned no content",
            retryable: true,
          },
        };
      }

      const usage = response.usage;
      return {
        success: true,
        data: {
          id: response.id,
          content: choice.message.content,
          usage: {
            promptTokens: usage?.prompt_tokens ?? 0,
            completionTokens: usage?.completion_tokens ?? 0,
            totalTokens: usage?.total_tokens ?? 0,
          },
          metadata: {
            provider: "openai",
            model: response.model,
            latencyMs: Date.now() - start,
            requestId: request.context.requestId,
          },
          finishReason: choice.finish_reason,
        },
      };
    } catch (error: any) {
      clearTimeout(timeout);
      if (error.name === "AbortError") {
        return {
          success: false,
          error: {
            code: "TIMEOUT",
            message: `Request timed out after ${request.timeoutMs || AI_RUNTIME_CONFIG.timeoutMs}ms`,
            retryable: true,
          },
        };
      }
      return {
        success: false,
        error: {
          code: "OPENAI_ERROR",
          message: error.message,
          retryable: true,
        },
      };
    }
  }
}
