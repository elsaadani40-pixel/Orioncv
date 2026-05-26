/**
 * أنواع البيانات لنظام الخريطة المهنية (Career Map System) V2
 */

export interface CareerMap {
  id?: string;
  userId: string;
  recommendedJobs: string[];
  recommendedCourses: string[];
  skillGaps: string[];
  lastAnalysisId?: string;
  updatedAt?: Date;
  createdAt?: Date;
}

export interface CareerRecommendation {
  jobTitle: string;
  relevanceScore: number; // 0-100
  requiredSkills: string[];
  missingSkills: string[];
}

export interface LearningPath {
  courseName: string;
  provider?: string;
  estimatedHours?: number;
  priority: 'high' | 'medium' | 'low';
}

export interface MarketInsight {
  skill: string;
  demandTrend: 'rising' | 'stable' | 'declining';
  averageSalary?: string;
  relevanceToUser: number;
}

export interface GenerateCareerMapInput {
  userId: string;
  skills: string[];
  missingSkills: string[];
  atsScore: number;
  matchScore: number;
  jobTitle?: string;
}
