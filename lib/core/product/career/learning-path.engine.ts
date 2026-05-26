import { LearningPath } from './types';

const COURSE_DATABASE: Record<string, { provider: string; hours: number }> = {
  react: { provider: 'Frontend Masters', hours: 20 },
  'next.js': { provider: 'Vercel Academy', hours: 15 },
  typescript: { provider: 'Udemy', hours: 10 },
  'node.js': { provider: 'Node School', hours: 25 },
  docker: { provider: 'Docker Docs', hours: 8 },
  aws: { provider: 'AWS Training', hours: 30 },
  python: { provider: 'Coursera', hours: 40 },
  sql: { provider: 'Khan Academy', hours: 12 },
};

export class LearningPathEngine {
  static generateCourses(skillGaps: string[], limit = 5): LearningPath[] {
    return skillGaps.slice(0, limit).map(skill => {
      const base = skill.toLowerCase();
      if (COURSE_DATABASE[base]) {
        return {
          courseName: `${base.charAt(0).toUpperCase() + base.slice(1)} Mastery`,
          provider: COURSE_DATABASE[base].provider,
          estimatedHours: COURSE_DATABASE[base].hours,
          priority: 'high',
        };
      }
      return {
        courseName: `Learn ${skill}`,
        provider: 'LinkedIn Learning',
        priority: 'medium',
      };
    });
  }

  static getTopCourseNames(courses: LearningPath[], limit = 5): string[] {
    return courses.slice(0, limit).map(c => c.courseName);
  }
}
