import { AIRuntime } from "./runtime/ai-runtime";
import { OpenAIProvider } from "./providers/openai-provider";
import { GeminiProvider } from "./providers/gemini-provider"; // استيراد مزود الخدمة المجاني
import { AI_RUNTIME_CONFIG } from "./runtime/ai-runtime-config";

export function createAIRuntime(): AIRuntime {
  // دمج الموفر الجديد ضمن خيارات السيرفر
  switch (AI_RUNTIME_CONFIG.defaultProvider) {
    case "gemini":
      return new AIRuntime(new GeminiProvider());
    case "openai":
    default:
      return new AIRuntime(new OpenAIProvider());
  }
}
