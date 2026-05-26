import { AnalysisResult } from './analysis.contract';

export interface ScoreWeights {
  atsWeight: number;
  matchWeight: number;
  skillsWeight: number;
  completenessWeight: number;
}

export interface RankingResult extends AnalysisResult {
  rank: number;
}
