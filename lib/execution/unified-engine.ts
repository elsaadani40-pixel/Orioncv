import { AIRuntime } from '@/lib/core/ai/runtime/ai-runtime';
import { OpenAIProvider } from '@/lib/core/ai/providers/openai/openai-provider';
import { IntelligenceOrchestrator } from '@/lib/core/orchestrator/intelligence.orchestrator';
import { SemanticEngine } from '@/lib/core/semantic/services/semantic-engine';
import { ATSScoringEngine } from '@/lib/core/ats/services/ats-scoring.engine';
import { JobMatchingEngine } from '@/lib/core/matching/services/job-matching.engine';
import type { JobDescription } from '@/lib/core/matching/contracts/job.types';
import type { IntelligenceResult, IntelligenceInput } from '@/lib/core/orchestrator/types';
import { Logger } from '@/lib/core/system/logger';
import { AppError } from '@/lib/core/system/errors';
import { Trace } from '@/lib/core/observability/trace';

export interface ExecutionContext {
  requestId: string;
  userId?: string;
}

export class UnifiedExecutionEngine {
  private orchestrator: IntelligenceOrchestrator;

  constructor(aiRuntime: AIRuntime) {
    const semanticEngine = new SemanticEngine(aiRuntime);
    const atsEngine = new ATSScoringEngine();
    const matchEngine = new JobMatchingEngine();
    this.orchestrator = new IntelligenceOrchestrator(semanticEngine, atsEngine, matchEngine);
  }

  async execute(
    cvText: string,
    job: JobDescription,
    context: ExecutionContext
  ): Promise<IntelligenceResult> {
    const { requestId } = context;
    const logger = new Logger({ requestId });

    Trace.emit({
      requestId,
      layer: 'execution-engine',
      status: 'start',
      timestamp: Date.now(),
    });

    logger.info({
      scope: 'UnifiedExecutionEngine',
      message: 'Execution started',
      data: { cvLength: cvText.length, jobTitle: job.title },
    });

    try {
      const input: IntelligenceInput = {
        meta: {
          requestId,
          timestamp: new Date().toISOString(),
          version: 'v1',
        },
        cvText: cvText.trim(),
        job,
      };

      const result = await this.orchestrator.execute(input);

      Trace.emit({
        requestId,
        layer: 'execution-engine',
        status: 'success',
        timestamp: Date.now(),
      });

      return result;
    } catch (error: any) {
      logger.error({
        scope: 'UnifiedExecutionEngine',
        message: 'Execution failed',
        data: { error: error.message },
      });
      throw new AppError(error.message, 'EXECUTION_FAILED');
    }
  }
}
