import { ResumeInput, ExtractedResume, ResumeAnalysis } from "./types";
import { ResumeAIEnhancer } from "./ai/enhancer";

export class ResumeAnalyzer {
  private ai = new ResumeAIEnhancer();

  extract(input: ResumeInput): ExtractedResume {
    const text = input.rawText.toLowerCase();

    const skills = this.extractSkills(text);
    const experience = this.extractExperience(text);

    return {
      skills,
      experience,
    };
  }

  analyze(resume: ExtractedResume): ResumeAnalysis {
    const score = this.calculateScore(resume);

    return {
      score,
      strengths: this.getStrengths(resume),
      weaknesses: this.getWeaknesses(resume),
      suggestions: this.getSuggestions(resume),
    };
  }

  async enhance(resume: ExtractedResume, analysis: ResumeAnalysis) {
    return await this.ai.enhance({
      resume,
      analysis,
    });
  }

  // ===== deterministic core =====

  private extractSkills(text: string): string[] {
    const skills = ["react", "node", "typescript", "next.js", "sql", "docker"];
    return skills.filter((s) => text.includes(s));
  }

  private extractExperience(text: string): string[] {
    return text.includes("year") ? ["experience_detected"] : [];
  }

  private calculateScore(resume: ExtractedResume): number {
    return Math.min(100, resume.skills.length * 15 + resume.experience.length * 20);
  }

  private getStrengths(resume: ExtractedResume): string[] {
    return resume.skills.length > 3 ? ["Strong technical skill set"] : ["Basic profile"];
  }

  private getWeaknesses(resume: ExtractedResume): string[] {
    return resume.skills.length < 3 ? ["Limited skill coverage"] : [];
  }

  private getSuggestions(): string[] {
    return ["Add more relevant skills", "Improve project descriptions"];
  }
}
