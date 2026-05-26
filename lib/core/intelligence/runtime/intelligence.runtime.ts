import { AnalysisInput, AnalysisResult } from '../contracts/analysis.contract';
import { KeywordAnalyzer } from '../analyzers/keyword.analyzer';
import { ATSAnalyzer } from '../analyzers/ats.analyzer';
import { ExperienceAnalyzer } from '../analyzers/experience.analyzer';
import { WeightedScorer } from '../scoring/weighted.scorer';

export class IntelligenceRuntime {
  static async analyze(input: AnalysisInput): Promise<AnalysisResult> {
    const keyword = new KeywordAnalyzer(input);
    const partial = await keyword.analyze();
    const experiences = await ExperienceAnalyzer.extract(input.cvText);
    const jobText = `${input.jobTitle} ${input.jobDescription}`;
    const atsScore = await ATSAnalyzer.compute(input.cvText, jobText);
    const matchScore = Math.min(98, Math.floor((partial.matchedSkills.length / Math.max(1, partial.missingSkills.length + partial.matchedSkills.length)) * 100));
    const overallScore = WeightedScorer.overallScore({
      ...partial,
      experiences,
      atsScore,
      matchScore,
      rawText: input.cvText,
      overallScore: 0,
    } as AnalysisResult);

    return {
      skills: partial.skills,
      experiences,
      atsScore,
      matchScore,
      matchedSkills: partial.matchedSkills,
      missingSkills: partial.missingSkills,
      recommendations: partial.recommendations,
      rawText: input.cvText,
      overallScore,
    };
  }
}
