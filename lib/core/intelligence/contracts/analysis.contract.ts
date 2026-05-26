/**
 * المهارة المستخرجة من السيرة الذاتية
 */
export interface Skill {
  name: string;           // اسم المهارة (مثال: React)
  confidence: number;     // درجة الثقة (0-100)
  source?: 'keyword' | 'semantic' | 'ai';
  category?: string;      // مثلاً: 'frontend', 'backend', 'devops'
}

/**
 * الخبرة المهنية المستخرجة
 */
export interface Experience {
  title: string;
  company: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  description?: string;
}

/**
 * نتيجة تحليل السيرة الذاتية
 */
export interface AnalysisResult {
  skills: Skill[];
  experiences: Experience[];
  atsScore: number;           // 0-100
  matchScore: number;         // 0-100
  matchedSkills: string[];    // المهارات المتطابقة مع الوصف الوظيفي
  missingSkills: string[];    // المهارات المطلوبة والمفقودة
  recommendations: string[];  // نصائح وتحسينات
  rawText?: string;
  overallScore?: number;      // درجة شاملة (اختياري)
}

/**
 * بيانات الإدخال للمحللات
 */
export interface AnalysisInput {
  cvText: string;
  jobTitle: string;
  jobDescription: string;
}
