import { ResumeRepository } from "./resume.repository";

export const ResumeService = {
  async saveResume(
    user_id: string,
    resume_text: string,
    improved_text: string,
    score: number
  ) {
    return ResumeRepository.create({
      user_id,
      resume_text,
      improved_text,
      score,
    });
  },

  async getHistory(user_id: string) {
    return ResumeRepository.findHistory(user_id, 10);
  },

  async getBestResume(user_id: string) {
    return ResumeRepository.getBest(user_id);
  },

  // 🔥 Business rule example
  async calculateScoreBoost(currentScore: number) {
    // simple enterprise-safe rule
    return Math.min(100, currentScore + 5);
  },
};
