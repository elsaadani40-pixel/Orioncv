import { CareerRecommendation } from './types';

const JOB_DATABASE: Record<string, { requiredSkills: string[]; weight: number }> = {
  'Frontend Developer': {
    requiredSkills: ['react', 'next.js', 'typescript', 'html', 'css', 'tailwind'],
    weight: 90,
  },
  'Backend Developer': {
    requiredSkills: ['node.js', 'python', 'java', 'sql', 'mongodb', 'postgresql'],
    weight: 85,
  },
  'Full Stack Engineer': {
    requiredSkills: ['react', 'node.js', 'typescript', 'sql', 'git', 'docker'],
    weight: 95,
  },
  'DevOps Engineer': {
    requiredSkills: ['docker', 'kubernetes', 'aws', 'azure', 'ci/cd', 'linux'],
    weight: 80,
  },
  'Data Scientist': {
    requiredSkills: ['python', 'sql', 'pandas', 'machine learning', 'statistics'],
    weight: 75,
  },
  'Mobile Developer': {
    requiredSkills: ['react native', 'flutter', 'swift', 'kotlin', 'android', 'ios'],
    weight: 70,
  },
  'Cloud Architect': {
    requiredSkills: ['aws', 'azure', 'gcp', 'terraform', 'kubernetes', 'networking'],
    weight: 85,
  },
};

export class RecommendationEngine {
  static recommend(userSkills: string[]): CareerRecommendation[] {
    const recommendations: CareerRecommendation[] = [];
    const normalizedUserSkills = (userSkills || []).map(skill => skill.toLowerCase().trim());

    for (const [jobTitle, data] of Object.entries(JOB_DATABASE)) {
      const required = data.requiredSkills;
      const matched = required.filter(skill => normalizedUserSkills.includes(skill));
      const missing = required.filter(skill => !normalizedUserSkills.includes(skill));
      const relevanceScore = Math.floor((matched.length / required.length) * data.weight);

      if (relevanceScore > 20) {
        recommendations.push({
          jobTitle,
          relevanceScore,
          requiredSkills: required,
          missingSkills: missing,
        });
      }
    }

    return recommendations.sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  static getTopJobTitles(recommendations: CareerRecommendation[], limit = 5): string[] {
    return recommendations.slice(0, limit).map(r => r.jobTitle);
  }

  static getCombinedSkillGaps(recommendations: CareerRecommendation[], limit = 5): string[] {
    const allMissing = recommendations.flatMap(r => r.missingSkills);
    const unique = [...new Set(allMissing)];
    const countMap = new Map<string, number>();
    allMissing.forEach(skill => countMap.set(skill, (countMap.get(skill) || 0) + 1));
    const sorted = unique.sort((a, b) => (countMap.get(b) || 0) - (countMap.get(a) || 0));
    return sorted.slice(0, limit);
  }
}
