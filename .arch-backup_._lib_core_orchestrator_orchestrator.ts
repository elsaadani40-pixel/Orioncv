import { ResumeAnalyzer } from "../product/resume/analyzer";
import { JobMatchingService } from "../product/match/service";
import { CareerService } from "../product/career/service";

import { MemoryStore } from "../memory/store";
import { ResumeRepository } from "../product/resume/db/repository";

export type OrchestratorInput = {
  user_id: string;
  resumeText: string;

  job?: {
    title: string;
    description: string;
    requiredSkills: string[];
  };

  experienceLevel: "junior" | "mid" | "senior";
};

export type OrchestratorResult = {
  resume: any;
  match?: any;
  career?: any;

  summary: string;
  nextAction: string;
};

export class Orchestrator {
  private resume = new ResumeAnalyzer();
  private match = new JobMatchingService();
  private career = new CareerService();

  private memory = new MemoryStore();
  private resumeRepo = new ResumeRepository();

  async run(input: OrchestratorInput): Promise<OrchestratorResult> {
    const { user_id } = input;

    // =========================
    // 1. LOAD PERSISTED MEMORY
    // =========================
    const memoryContext = await this.memory.buildContext(user_id);

    // =========================
    // 2. RESUME PIPELINE
    // =========================
    const extracted = this.resume.extract({
      rawText:
        input.resumeText +
        JSON.stringify(memoryContext),
    });

    const analysis = this.resume.analyze(extracted);

    const enhanced = await this.resume.enhance(
      extracted,
      analysis
    );

    // =========================
    // 3. SAVE RESUME VERSION (PERSISTENCE)
    // =========================
    await this.resumeRepo.save(user_id, {
      extracted,
      analysis,
      enhanced,
      createdAt: Date.now(),
    });

    // =========================
    // 4. JOB MATCHING (OPTIONAL)
    // =========================
    let matchResult = null;

    if (input.job) {
      matchResult = await this.match.match(
        extracted.skills,
        input.job
      );
    }

    // =========================
    // 5. CAREER INTELLIGENCE
    // =========================
    const career = await this.career.generateCareerPlan({
      currentSkills: extracted.skills,
      targetRole:
        input.job?.title || "Software Engineer",
      experienceLevel: input.experienceLevel,
      jobGaps: matchResult?.missingSkills || [],
    });

    // =========================
    // 6. WRITE BACK TO MEMORY (IMPORTANT)
    // =========================

    await this.memory.add({
      user_id,
      type: "result",
      key: "resume_analysis",
      value: {
        score: analysis.score,
      },
      importance: 1,
      createdAt: Date.now(),
    });

    if (matchResult) {
      await this.memory.add({
        user_id,
        type: "result",
        key: "job_match",
        value: {
          score: matchResult.score,
        },
        importance: 1,
        createdAt: Date.now(),
      });
    }

    await this.memory.add({
      user_id,
      type: "goal",
      key: "career_plan",
      value: career,
      importance: 0.9,
      createdAt: Date.now(),
    });

    // =========================
    // 7. FINAL RESPONSE
    // =========================
    return {
      resume: {
        extracted,
        analysis,
        enhanced,
      },

      match: matchResult,

      career,

      summary: this.buildSummary(analysis, matchResult),

      nextAction: this.getNextAction(
        matchResult,
        career
      ),
    };
  }

  // =========================
  // HELPERS
  // =========================

  private buildSummary(analysis: any, match: any) {
    return `
Resume Score: ${analysis?.score || 0}
${
  match
    ? `Job Match Score: ${match.score}`
    : "No job match provided"
}

System has processed your profile using AI + memory + persistence layer.
    `.trim();
  }

  private getNextAction(match: any, career: any) {
    if (match && match.score < 50) {
      return "Focus on missing job-required skills first";
    }

    if (career?.prioritySkills?.length) {
      return `Improve: ${career.prioritySkills[0]}`;
    }

    return "Continue building technical depth and projects";
  }
}
