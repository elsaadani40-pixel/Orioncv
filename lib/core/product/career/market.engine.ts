import { MarketInsight } from './types';

const MARKET_DATA: Record<string, { trend: 'rising' | 'stable' | 'declining'; salary: string }> = {
  react: { trend: 'rising', salary: '$90k - $130k' },
  'next.js': { trend: 'rising', salary: '$100k - $150k' },
  typescript: { trend: 'rising', salary: '$95k - $140k' },
  'node.js': { trend: 'stable', salary: '$85k - $125k' },
  python: { trend: 'rising', salary: '$100k - $160k' },
  docker: { trend: 'stable', salary: '$90k - $130k' },
  aws: { trend: 'rising', salary: '$110k - $170k' },
};

export class MarketEngine {
  static getInsightsForSkills(skills: string[]): MarketInsight[] {
    return skills.map(skill => {
      const data = MARKET_DATA[skill.toLowerCase()] || { trend: 'stable', salary: 'N/A' };
      return {
        skill,
        demandTrend: data.trend,
        averageSalary: data.salary,
        relevanceToUser: 70,
      };
    });
  }
}
