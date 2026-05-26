import { AnalysisResult } from '../contracts/analysis.contract';

export class WeightedScorer {
  static overallScore(result: AnalysisResult): number {
    const w = { ats: 0.4, match: 0.3, skills: 0.2, complete: 0.1 };
    const skillsScore = Math.min(100, result.skills.length * 12);
    const completeScore = result.rawText && result.rawText.length > 500 ? 80 : 50;
    return Math.round(
      result.atsScore * w.ats +
      result.matchScore * w.match +
      skillsScore * w.skills +
      completeScore * w.complete
    );
  }
}
