import { TextNormalizer } from '../normalization/text.normalizer';

export class ATSAnalyzer {
  static async compute(cvText: string, jobText: string): Promise<number> {
    const normCv = TextNormalizer.normalize(cvText);
    const normJob = TextNormalizer.normalize(jobText);

    let score = 20; // أساس
    score += this.evaluateSkillsDensity(normCv, normJob);
    score += this.evaluateFormatting(cvText);
    score += this.evaluateLength(cvText);
    return Math.min(100, Math.max(0, score));
  }

  private static evaluateSkillsDensity(cv: string, job: string): number {
    const jobWords = new Set(job.split(/\s+/));
    const cvWords = cv.split(/\s+/);
    let matches = 0;
    for (const w of cvWords) if (jobWords.has(w)) matches++;
    const density = matches / cvWords.length;
    return Math.min(30, density * 60);
  }

  private static evaluateFormatting(text: string): number {
    let points = 0;
    
    // دعم العناوين بالعربية والإنجليزية
    const hasStandardSections = /(experience|education|skills|summary|الخبرة|الخبرات|التعليم|المؤهلات|المهارات|الملخص|النبذة)/i.test(text);
    if (hasStandardSections) points += 8;
    if (/\b\d{4}\b/.test(text)) points += 5;   // وجود سنوات
    if (/[•\-*]/.test(text)) points += 4;       // وجود نقاط نقطية
    
    return Math.min(20, points);
  }

  private static evaluateLength(text: string): number {
    const words = text.split(/\s+/).length;
    if (words >= 300 && words <= 600) return 25;
    if (words > 200 && words < 800) return 15;
    return 5;
  }
}
