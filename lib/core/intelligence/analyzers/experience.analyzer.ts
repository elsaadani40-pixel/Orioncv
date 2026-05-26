import { Experience } from '../contracts/analysis.contract';

export class ExperienceAnalyzer {
  static async extract(cvText: string): Promise<Experience[]> {
    const experiences: Experience[] = [];
    const lines = cvText.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // دعم الكلمات المفتاحية بالعربية والإنجليزية
      const isExperienceHeader = /(experience|work|employment|الخبرة|الخبرات|المسيرة المهنية|التاريخ الوظيفي|العمل السابق)/i.test(line);
      
      if (isExperienceHeader) {
        if (i + 1 < lines.length) {
          experiences.push({
            title: lines[i + 1].trim(),
            company: lines[i + 2]?.trim() || '',
            description: lines[i + 3]?.trim() || '',
          });
        }
      }
    }
    return experiences;
  }
}
