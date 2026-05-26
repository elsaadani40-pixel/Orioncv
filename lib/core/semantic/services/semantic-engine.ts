import { AIRuntime } from "@/lib/core/ai/runtime/ai-runtime";
import type { SemanticProfile } from "../contracts/semantic.types";

type AnalyzeInput = {
  cvText: string;
  requestId: string;
};

export class SemanticEngine {
  constructor(private readonly aiRuntime: AIRuntime) {}

  async analyze(input: AnalyzeInput): Promise<SemanticProfile> {
    let skills: Array<{name: string; confidence: number; source?: string}> = [];
    let experiences: Array<any> = [];
    let overallConfidence = 0;

    try {
      const result = await this.aiRuntime.generate({
        cvText: input.cvText,
        requestId: input.requestId,
      });

      if (result.success && result.data) {
        const content = result.data.content;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const parsed = JSON.parse(jsonMatch[0]);
            skills = parsed.skills || [];
            experiences = parsed.experiences || [];
            overallConfidence = parsed.overallConfidence || 70;
          } catch (e) { /* ignore */ }
        }
      }
    } catch (error) {
      console.error("AI generate failed:", error);
    }

    // الخوارزمية الاحتياطية اليدوية (تعمل دائماً)
    if (skills.length === 0) {
      const text = input.cvText.toLowerCase();
      const commonSkills = [
        "react", "next.js", "typescript", "javascript", "node.js", "python",
        "html", "css", "tailwind", "redux", "mongodb", "postgresql", "git"
      ];
      skills = commonSkills
        .filter(skill => text.includes(skill.toLowerCase()))
        .map(skill => ({ 
          name: skill.charAt(0).toUpperCase() + skill.slice(1), 
          confidence: 85, 
          source: "inferred" as const 
        }));
      overallConfidence = skills.length > 0 ? 80 : 30;
    }

    return {
      id: `sem_${input.requestId}`,
      rawText: input.cvText,
      skills,
      experiences,
      overallConfidence,
      createdAt: new Date().toISOString(),
      version: "v3",
    };
  }
}
