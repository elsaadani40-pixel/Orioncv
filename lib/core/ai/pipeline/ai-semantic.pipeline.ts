import { AIOrchestrator } from "../orchestrator/ai-orchestrator";
import { SemanticEngine } from "../../semantic/services/semantic-engine";
import { SemanticProfile } from "../../semantic/contracts/semantic.types";

/**
 * AI → Semantic Pipeline V3 (Correct Architecture)
 * -----------------------------------------------
 * Orchestrator is explicitly used for execution control
 */

export class AISemanticPipeline {
  constructor(
    private readonly orchestrator: AIOrchestrator,
    private readonly semantic: SemanticEngine
  ) {}

  async processCV(cvText: string): Promise<SemanticProfile> {
    // Step 1: Use orchestrator as execution gate
    const execution = await this.orchestrator.execute({
      requestId: this.generateId(),

      messages: [
        {
          id: "system",
          role: "system",
          content:
            "Prepare CV for semantic extraction. Do not hallucinate.",
        },
        {
          id: "user",
          role: "user",
          content: cvText,
        },
      ],
    });

    if (!execution.success) {
      throw new Error(
        `PIPELINE_FAILED: ${execution.error.code}`
      );
    }

    // Step 2: Pass clean output to semantic engine
    return this.semantic.analyze(execution.data.content);
  }

  private generateId(): string {
    return `pipe_${crypto.randomUUID()}`;
  }
}
