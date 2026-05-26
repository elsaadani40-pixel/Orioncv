import { Telemetry } from "@/lib/core/observability/telemetry";

export interface PromptDefinition {
  version: string;
  systemPrompt: string;
  userTemplate: (data: any) => string;
}

export class PromptManager {
  // قاعدة البيانات المركزية لإصدارات الـ Prompts (Prompt Versioning Registry)
  private static registry: Record<string, Record<string, PromptDefinition>> = {
    ats: {
      "1.0": {
        version: "1.0",
        systemPrompt: "You are an ATS parser. Return a valid JSON object only. No markdown, no explanations.",
        userTemplate: (data: any) => `CV: ${data.cvText}\nJob: ${data.jobTitle} ${data.jobDescription}`
      },
      "2.0": {
        version: "2.0",
        systemPrompt: "You are Orion ATS. Extract skills and calculate score. Output JSON.",
        userTemplate: (data: any) => `Text: ${data.cvText}`
      }
    },
    roadmap: {
      "1.0": {
        version: "1.0",
        systemPrompt: "You are Orion Career Roadmap AI. Return valid JSON only. No markdown.",
        userTemplate: (data: any) => `RESUME:\n${data.resume}\n\nROLE:\n${data.targetRole}`
      }
    }
  };

  // جلب الـ Prompt بالإصدار المحدد برمجياً لمنع العشوائية (Prompt Gating)
  static get(domain: string, version = "1.0"): PromptDefinition {
    const domainRegistry = this.registry[domain];
    if (!domainRegistry) {
      throw new Error(`Domain ${domain} not registered in PromptManager`);
    }
    const prompt = domainRegistry[version];
    if (!prompt) {
      throw new Error(`Version ${version} of domain ${domain} not found`);
    }
    
    Telemetry.info("prompt.manager.access", "Prompt version accessed successfully", { domain, version });
    return prompt;
  }
}
