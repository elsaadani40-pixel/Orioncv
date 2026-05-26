import { AIProvider } from "../providers/ai-provider";
import { AIRequest, AIResult } from "../contracts/ai-provider";

/**
 * AI Orchestrator V3 (Clean Production Grade)
 * ------------------------------------------
 * - strict execution control
 * - safe retry mechanism
 * - timeout protection
 * - no unsafe any usage
 */

type OrchestratorConfig = Readonly<{
  maxRetries: number;
  timeoutMs: number;
}>;

export class AIOrchestrator {
  constructor(
    private readonly provider: AIProvider,
    private readonly config: OrchestratorConfig = {
      maxRetries: 2,
      timeoutMs: 30000,
    }
  ) {}

  async execute(request: AIRequest): Promise<AIResult> {
    let lastError: unknown = null;

    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        const result = await this.executeWithTimeout(request);

        if (result.success) {
          return this.postProcess(result);
        }

        lastError = result.error;
      } catch (err) {
        lastError = err;
      }
    }

    return this.buildFailure(lastError);
  }

  /**
   * Timeout-protected execution
   */
  private async executeWithTimeout(
    request: AIRequest
  ): Promise<AIResult> {
    const timeoutPromise = new Promise<AIResult>((_, reject) => {
      setTimeout(() => {
        reject(new Error("AI_TIMEOUT_EXCEEDED"));
      }, this.config.timeoutMs);
    });

    return Promise.race([
      this.provider.generate(request),
      timeoutPromise,
    ]);
  }

  /**
   * Post-processing hook (safe enrichment only)
   */
  private postProcess(result: AIResult): AIResult {
    if (!result.success) {
      return result;
    }

    return {
      success: true,
      data: {
        ...result.data,
        metadata: {
          ...result.data.metadata,
          orchestratedAt: new Date().toISOString(),
        },
      },
    };
  }

  /**
   * Controlled failure response builder
   */
  private buildFailure(error: unknown): AIResult {
    const message =
      error instanceof Error
        ? error.message
        : "UNKNOWN_ORCHESTRATOR_ERROR";

    return {
      success: false,
      error: {
        code: "ORCHESTRATOR_FAILED",
        message,
        retryable: false,
      },
    };
  }
}
