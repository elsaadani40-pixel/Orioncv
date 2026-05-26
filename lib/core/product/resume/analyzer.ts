import { ResumeAIEnhancer } from "./ai/enhancer";

// =========================
// TYPES (LOCAL SAFE CONTRACT)
// =========================

export type ResumeInput = {
  rawText: string;
};

export type ExtractedResume = {
  skills: string[];
  experience: string[];
};

export type ResumeAnalysis = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
};

// =========================
// RESUME ANALYZER
// =========================

export class ResumeAnalyzer {
  private ai = new ResumeAIEnhancer();

  // =========================
  // 1. EXTRACTION LAYER
  // =========================
  extract(input: ResumeInput): ExtractedResume {
    if (!input?.rawText) {
      throw new Error("Invalid resume input");
    }

    const text = input.rawText.toLowerCase();

    return {
      skills: this.extractSkills(text),
      experience: this.extractExperience(text),
    };
  }

  // =========================
  // 2. ANALYSIS LAYER
  // =========================
  analyze(resume: ExtractedResume): ResumeAnalysis {
    if (!resume) {
      throw new Error("Missing extracted resume");
    }

    const score = this.calculateScore(resume);

    return {
      score,
      strengths: this.getStrengths(resume),
      weaknesses: this.getWeaknesses(resume),
      suggestions: this.getSuggestions(resume),
    };
  }

  // =========================
  // 3. AI ENHANCEMENT LAYER
  // =========================
  async enhance(resume: ExtractedResume, analysis: ResumeAnalysis) {
    try {
      return await this.ai.enhance({
        resume,
        analysis,
      });
    } catch (err) {
      // SAFE FALLBACK (important in production)
      return {
        enhanced: resume,
        note: "AI enhancement failed, fallback used",
      };
    }
  }

  // =========================
  // INTERNAL HELPERS
  // =========================

  private extractSkills(text: string): string[] {
    const skills = ["react", "node", "typescript", "api", "sql"];

    return skills.filter((skill) => text.includes(skill));
  }

  private extractExperience(text: string): string[] {
    const experiences: string[] = [];

    if (text.includes("developer")) experiences.push("software development");
    if (text.includes("engineer")) experiences.push("engineering");

    return experiences;
  }

  private calculateScore(resume: ExtractedResume): number {
    let score = 50;

    score += resume.skills.length * 10;
    score += resume.experience.length * 5;

    return Math.min(score, 100);
  }

  private getStrengths(resume: ExtractedResume): string[] {
    const strengths: string[] = [];

    if (resume.skills.length > 3) {
      strengths.push("strong technical skill set");
    }

    if (resume.experience.length > 1) {
      strengths.push("diverse experience");
    }

    return strengths;
  }

  private getWeaknesses(resume: ExtractedResume): string[] {
    const weaknesses: string[] = [];

    if (resume.skills.length < 2) {
      weaknesses.push("limited technical skills");
    }

    return weaknesses;
  }

  private getSuggestions(resume: ExtractedResume): string[] {
    const suggestions: string[] = [];

    if (resume.skills.length < 3) {
      suggestions.push("add more technical skills");
    }

    suggestions.push("add quantified achievements");

    return suggestions;
  }
}
