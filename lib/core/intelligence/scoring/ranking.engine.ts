import { AnalysisResult, Skill } from '../contracts/analysis.contract';

export class RankingEngine {
  static rankByScore(results: AnalysisResult[]): AnalysisResult[] {
    return [...results].sort((a, b) => b.atsScore - a.atsScore);
  }
  static topRecommendations(results: AnalysisResult[], limit = 3): string[] {
    const all = results.flatMap(r => r.recommendations);
    return [...new Set(all)].slice(0, limit);
  }
}
