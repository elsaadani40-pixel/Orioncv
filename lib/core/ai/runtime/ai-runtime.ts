import { AIProvider, AIRequest, AIResult } from "../contracts/ai-provider";
import { AI_RUNTIME_CONFIG } from "./ai-runtime-config";

export class AIRuntime {
  constructor(private provider: AIProvider) {}

  async generate(params: { cvText: string; requestId: string }): Promise<AIResult> {
    const systemPrompt = `أنت خبير في تحليل السير الذاتية. قم باستخراج المهارات والخبرات من النص التالي.
مهمتك: استخرج بدقة جميع المهارات التقنية والشخصية، والخبرات العملية (المسمى الوظيفي، الشركة، المدة).
قم بإرجاع JSON بالشكل التالي فقط:
{
  "skills": [
    {"name": "React", "confidence": 95},
    {"name": "TypeScript", "confidence": 90}
  ],
  "experiences": [
    {"title": "مهندس برمجيات", "company": "شركة مثال", "duration": "2020-2024"}
  ],
  "overallConfidence": 85
}
لا تكتب أي شيء خارج JSON.`;

    const request: AIRequest = {
      context: { requestId: params.requestId },
      messages: [
        { id: crypto.randomUUID(), role: "system", content: systemPrompt, metadata: { timestamp: new Date().toISOString() } },
        { id: crypto.randomUUID(), role: "user", content: params.cvText, metadata: { timestamp: new Date().toISOString() } }
      ],
      temperature: 0.2,
      maxTokens: 2000,
      timeoutMs: AI_RUNTIME_CONFIG.timeoutMs,
      responseFormat: { type: "json_object" }
    };
    return this.execute(request);
  }

  async execute(request: AIRequest): Promise<AIResult> {
    const attempts = AI_RUNTIME_CONFIG.retryAttempts;
    let lastError: AIResult | null = null;
    for (let i = 0; i <= attempts; i++) {
      const result = await this.runOnce(request);
      if (result.success) return result;
      lastError = result;
      if (!result.error.retryable) return result;
    }
    return lastError || {
      success: false,
      error: {
        code: "UNKNOWN_ERROR",
        message: "Execution failed without result",
        retryable: false,
      },
    };
  }

  private async runOnce(request: AIRequest): Promise<AIResult> {
    const start = Date.now();
    const timeoutPromise = new Promise<AIResult>((_, reject) => {
      setTimeout(() => {
        reject({
          success: false,
          error: {
            code: "TIMEOUT",
            message: "AI execution timeout",
            retryable: true,
          },
        });
      }, AI_RUNTIME_CONFIG.timeoutMs);
    });

    try {
      const executionPromise = this.provider.generate({
        ...request,
        temperature: request.temperature ?? AI_RUNTIME_CONFIG.temperature,
        maxTokens: request.maxTokens ?? AI_RUNTIME_CONFIG.maxTokens,
      });

      const result = (await Promise.race([executionPromise, timeoutPromise])) as AIResult;
      if (result.success && result.data) {
        try {
          const parsed = JSON.parse(result.data.content);
          return {
            success: true,
            data: {
              ...result.data,
              content: JSON.stringify(parsed),
            },
          };
        } catch {
          return result;
        }
      }
      return result;
    } catch (err) {
      return {
        success: false,
        error: {
          code: "RUNTIME_ERROR",
          message: err instanceof Error ? err.message : "Unknown runtime error",
          retryable: true,
        },
      };
    }
  }
}
