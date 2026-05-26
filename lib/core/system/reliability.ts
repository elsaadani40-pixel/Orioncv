import { Telemetry } from "@/lib/core/observability/telemetry";

type CircuitState = "closed" | "open" | "half-open";

// أ) كلاس قاطع التيار التلقائي لحماية السيرفر من التوقف عند تعطل الخدمات الخارجية (Circuit Breaker)
export class CircuitBreaker {
  private state: CircuitState = "closed";
  private failureCount = 0;
  private lastFailureTime: number | null = null;

  constructor(
    private readonly threshold = 3,      // عدد الأخطاء المسموح بها قبل فتح القاطع (Trip)
    private readonly cooldownMs = 15000  // وقت التبريد قبل المحاولة مجدداً (15 ثانية)
  ) {}

  async execute<T>(fn: () => Promise<T>, fallback: () => Promise<T>): Promise<T> {
    // إذا كان القاطع مفتوحاً، نتحقق من انتهاء فترة التبريد
    if (this.state === "open") {
      if (this.lastFailureTime && Date.now() - this.lastFailureTime > this.cooldownMs) {
        this.state = "half-open";
        Telemetry.warn("circuit.breaker.state", "Circuit Breaker transitioned to HALF-OPEN, testing connection");
      } else {
        // حظر الاتصال المعطل فوراً وتوفير البديل التلقائي دون استهلاك وقت أو جهد خادم (0ms Latency)
        Telemetry.warn("circuit.breaker.tripped", "Circuit is OPEN. Executing fallback immediately");
        return fallback();
      }
    }

    try {
      const result = await fn();
      
      // في حال نجاح المحاولة أثناء حالة الاختبار، نعيد إغلاق القاطع وتصفير العداد
      if (this.state === "half-open") {
        this.state = "closed";
        this.failureCount = 0;
        Telemetry.info("circuit.breaker.state", "Circuit successfully CLOSED and reset");
      }
      return result;
    } catch (err: any) {
      this.failureCount++;
      this.lastFailureTime = Date.now();
      
      if (this.state === "half-open" || this.failureCount >= this.threshold) {
        this.state = "open";
        Telemetry.error("circuit.breaker.tripped", "Circuit Breaker TRIPPED to OPEN state due to failures", {
          failures: this.failureCount,
          error: err.message,
        });
      }
      return fallback();
    }
  }
}

// ب) محرك إعادة المحاولة بمضاعفة وقت الانتظار تلقائياً لتجنب جهاد المعالجات (Exponential Backoff Retry Engine)
export class RetryEngine {
  static async executeWithBackoff<T>(
    fn: () => Promise<T>,
    retries = 3,
    delayMs = 400,
    factor = 2
  ): Promise<T> {
    let currentDelay = delayMs;
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await fn();
      } catch (err: any) {
        if (attempt === retries) {
          throw err;
        }
        Telemetry.warn("retry.engine.backoff", `Attempt ${attempt} failed. Retrying in ${currentDelay}ms...`, {
          error: err.message,
        });
        await new Promise((resolve) => setTimeout(resolve, currentDelay));
        currentDelay *= factor; // مضاعفة وقت الانتظار أسيّاً (مثال: 400ms -> 800ms -> 1600ms)
      }
    }
    throw new Error("Retry execution exceeded max attempts");
  }
}
