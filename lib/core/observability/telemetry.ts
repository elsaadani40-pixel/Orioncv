import { AsyncLocalStorage } from 'async_hooks';

export type TelemetryStore = {
  requestId: string;
  userId?: string;
  startTime: number;
};

export const telemetryContext = new AsyncLocalStorage<TelemetryStore>();

const MODEL_PRICING = {
  'gpt-4o-mini': { input: 0.15 / 1000000, output: 0.60 / 1000000 },
};

export class Telemetry {
  private static log(level: 'INFO' | 'WARN' | 'ERROR', scope: string, message: string, data?: any) {
    const store = telemetryContext.getStore();
    const payload = {
      timestamp: new Date().toISOString(),
      level,
      requestId: store?.requestId || 'system_event',
      userId: store?.userId || 'anonymous',
      durationMs: store ? Date.now() - store.startTime : undefined,
      scope,
      message,
      data,
    };
    process.stdout.write(JSON.stringify(payload) + '\n');
  }

  static info(scope: string, message: string, data?: any) {
    this.log('INFO', scope, message, data);
  }

  static warn(scope: string, message: string, data?: any) {
    this.log('WARN', scope, message, data);
  }

  static error(scope: string, message: string, data?: any) {
    this.log('ERROR', scope, message, data);
  }

  static trackAICost(model: string, promptTokens: number, completionTokens: number) {
    const pricing = MODEL_PRICING[model as keyof typeof MODEL_PRICING] || MODEL_PRICING['gpt-4o-mini'];
    const inputCost = promptTokens * pricing.input;
    const outputCost = completionTokens * pricing.output;
    const totalCost = inputCost + outputCost;

    this.info('ai.telemetry.cost', 'AI execution financial snapshot', {
      model,
      promptTokens,
      completionTokens,
      costUSD: totalCost,
    });

    return totalCost;
  }

  static async startSpan<T>(spanName: string, fn: () => Promise<T>): Promise<T> {
    const started = Date.now();
    this.info('system.span.start', `Entering step: ${spanName}`);
    try {
      const result = await fn();
      this.info('system.span.success', `Exited step: ${spanName} successfully`, {
        durationMs: Date.now() - started,
      });
      return result;
    } catch (err: any) {
      this.error('system.span.failure', `Failed step: ${spanName}`, {
        durationMs: Date.now() - started,
        error: err.message,
      });
      throw err;
    }
  }
}
