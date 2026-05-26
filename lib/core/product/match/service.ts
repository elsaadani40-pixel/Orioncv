import { JobMatchEngine } from "./engine";
import { MatchAIEnhancer } from "./ai/enhancer";

export class JobMatchingService {
  private engine = new JobMatchEngine();
  private ai = new MatchAIEnhancer();

  async match(resumeSkills: string[], job: any) {
    // 1. deterministic core
    const baseResult = this.engine.match({
      resumeSkills,
      resumeExperience: [],
      job,
    });

    // 2. AI enhancement (optional layer)
    const aiResult = await this.ai.enhance(
      baseResult
    );

    return {
      ...baseResult,
      ai: aiResult,
    };
  }
}
