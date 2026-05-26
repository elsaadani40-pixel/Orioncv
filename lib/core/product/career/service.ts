import { GenerateCareerMapInput, CareerMap } from './types';
import { CareerRepository } from './repository';
import { RecommendationEngine } from './recommendation.engine';
import { LearningPathEngine } from './learning-path.engine';
import { MarketEngine } from './market.engine';

export class CareerService {
  static async generateCareerMap(input: GenerateCareerMapInput): Promise<CareerMap> {
    // 1. الحصول على توصيات الوظائف
    const jobRecommendations = RecommendationEngine.recommend(input.skills);
    const recommendedJobs = RecommendationEngine.getTopJobTitles(jobRecommendations);
    const combinedSkillGaps = RecommendationEngine.getCombinedSkillGaps(jobRecommendations);

    // 2. توليد المسار التعليمي
    const learningPaths = LearningPathEngine.generateCourses(combinedSkillGaps);
    const recommendedCourses = LearningPathEngine.getTopCourseNames(learningPaths);

    // 3. تحليل السوق (اختياري – يمكن استخدامه لاحقًا)
    const marketInsights = MarketEngine.getInsightsForSkills(input.skills);

    // 4. دمج النتائج وحفظها
    const careerMap: CareerMap = {
      userId: input.userId,
      recommendedJobs,
      recommendedCourses,
      skillGaps: combinedSkillGaps.slice(0, 5),
      lastAnalysisId: undefined,
    };

    const saved = await CareerRepository.upsert(careerMap);
    if (!saved) throw new Error('Failed to save career map');
    return saved;
  }

  static async getCareerMap(userId: string): Promise<CareerMap | null> {
    return await CareerRepository.findByUserId(userId);
  }

  static async refreshFromAnalysis(
    userId: string,
    analysisId: string,
    skills: string[],
    missingSkills: string[],
    atsScore: number,
    matchScore: number
  ): Promise<CareerMap> {
    const input: GenerateCareerMapInput = { userId, skills, missingSkills, atsScore, matchScore };
    const newMap = await this.generateCareerMap(input);
    if (newMap.id) {
      await CareerRepository.upsert({ ...newMap, lastAnalysisId: analysisId });
    }
    return newMap;
  }
}
