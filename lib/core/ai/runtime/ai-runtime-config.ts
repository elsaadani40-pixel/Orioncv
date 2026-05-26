import { AIProviderName } from "../contracts/ai-provider";

type AIRuntimeConfig = {
  defaultProvider: AIProviderName;
  timeoutMs: number;
  retryAttempts: number;
  temperature: number;
  maxTokens: number;
  enableTracing: boolean;
  enableUsageTracking: boolean;
};

function getEnvNumber(key: string, fallback: number): number {
  const value = process.env[key];
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getEnvBoolean(key: string, fallback: boolean): boolean {
  const value = process.env[key];
  if (!value) return fallback;
  return value === "true";
}

function getEnvProvider(key: string, fallback: AIProviderName): AIProviderName {
  const value = process.env[key];
  if (value === "openai" || value === "anthropic" || value === "gemini") {
    return value;
  }
  return fallback;
}

// Next.js 16: تعيين "gemini" كموفر افتراضي لمنع أي استهلاك مالي لـ OpenAI
export const AI_RUNTIME_CONFIG: Readonly<AIRuntimeConfig> =
  Object.freeze({
    defaultProvider: getEnvProvider(
      "AI_DEFAULT_PROVIDER",
      "gemini" // تم التعديل الافتراضي لـ gemini
    ),
    timeoutMs: getEnvNumber("AI_TIMEOUT_MS", 30000),
    retryAttempts: getEnvNumber("AI_RETRY_ATTEMPTS", 2),
    temperature: getEnvNumber("AI_TEMPERATURE", 0.2),
    maxTokens: getEnvNumber("AI_MAX_TOKENS", 2000),
    enableTracing: getEnvBoolean("AI_ENABLE_TRACING", true),
    enableUsageTracking: getEnvBoolean("AI_ENABLE_USAGE_TRACKING", true),
  });
