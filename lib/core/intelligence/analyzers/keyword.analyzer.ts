import { Skill, AnalysisInput, AnalysisResult } from '../contracts/analysis.contract';
import { TextNormalizer } from '../normalization/text.normalizer';

/**
 * قاعدة المهارات مع مرادفاتها وفئاتها
 */
export const SKILLS_KNOWLEDGE_BASE: Record<string, { variants: string[]; category: string; weight: number }> = {
  'react': { variants: ['react', 'react.js', 'reactjs', 'react js'], category: 'frontend', weight: 95 },
  'next.js': { variants: ['next.js', 'nextjs', 'next js'], category: 'frontend', weight: 90 },
  'typescript': { variants: ['typescript', 'ts', 'type script'], category: 'language', weight: 90 },
  'javascript': { variants: ['javascript', 'js', 'ecmascript', 'es6'], category: 'language', weight: 100 },
  'node.js': { variants: ['node.js', 'nodejs', 'node'], category: 'backend', weight: 85 },
  'python': { variants: ['python', 'django', 'flask', 'fastapi'], category: 'backend', weight: 85 },
  'html': { variants: ['html', 'html5', 'hypertext markup'], category: 'frontend', weight: 80 },
  'css': { variants: ['css', 'css3', 'style sheets'], category: 'frontend', weight: 80 },
  'tailwind': { variants: ['tailwind', 'tailwindcss', 'tailwind css'], category: 'frontend', weight: 75 },
  'mongodb': { variants: ['mongodb', 'mongo', 'nosql'], category: 'database', weight: 70 },
  'postgresql': { variants: ['postgresql', 'postgres', 'pg'], category: 'database', weight: 75 },
  'docker': { variants: ['docker', 'container', 'dockerfile'], category: 'devops', weight: 80 },
  'aws': { variants: ['aws', 'amazon web services', 'ec2', 's3', 'lambda'], category: 'cloud', weight: 85 },
  'git': { variants: ['git', 'github', 'gitlab', 'version control'], category: 'tools', weight: 80 },
};

export class KeywordAnalyzer {
  private input: AnalysisInput;
  private normalizedCv: string;
  private normalizedJob: string;

  constructor(input: AnalysisInput) {
    this.input = input;
    this.normalizedCv = TextNormalizer.normalize(input.cvText);
    this.normalizedJob = TextNormalizer.normalize(`${input.jobTitle} ${input.jobDescription}`);
  }

  async analyze(): Promise<Pick<AnalysisResult, 'skills' | 'matchedSkills' | 'missingSkills' | 'recommendations'>> {
    const skills = this.extractSkills();
    const matchedSkills = this.getMatchedSkills(skills);
    const missingSkills = this.getMissingSkills(matchedSkills);
    const recommendations = this.generateRecommendations(skills, matchedSkills, missingSkills);
    return { skills, matchedSkills, missingSkills, recommendations };
  }

  private extractSkills(): Skill[] {
    const found: Skill[] = [];
    for (const [canonical, info] of Object.entries(SKILLS_KNOWLEDGE_BASE)) {
      for (const variant of info.variants) {
        if (this.normalizedCv.includes(variant)) {
          found.push({
            name: canonical,
            confidence: info.weight,
            source: 'keyword',
            category: info.category,
          });
          break;
        }
      }
    }
    // إزالة التكرارات
    const unique = found.filter((s, i, self) => self.findIndex(x => x.name === s.name) === i);
    return unique;
  }

  private getMatchedSkills(skills: Skill[]): string[] {
    return skills.filter(s => this.normalizedJob.includes(s.name)).map(s => s.name);
  }

  private getMissingSkills(matchedSkills: string[]): string[] {
    const allJobSkills = Object.keys(SKILLS_KNOWLEDGE_BASE).filter(skill =>
      this.normalizedJob.includes(skill)
    );
    return allJobSkills.filter(skill => !matchedSkills.includes(skill));
  }

  private generateRecommendations(skills: Skill[], matched: string[], missing: string[]): string[] {
    const recs: string[] = [];
    if (missing.length) recs.push(`✨ أضف المهارات المطلوبة: ${missing.slice(0, 5).join(', ')}`);
    if (skills.length < 4) recs.push('📚 أضف المزيد من المهارات التقنية المطلوبة في السوق.');
    if (this.input.cvText.length < 500) recs.push('📄 السيرة الذاتية قصيرة جداً. أضف تفاصيل عن مشاريعك وإنجازاتك.');
    if (recs.length === 0) recs.push('🏆 سيرتك الذاتية ممتازة! ركز الآن على تحسين حضورك الشخصي.');
    return recs;
  }
}
