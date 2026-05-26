'use server';

import { IntelligenceRuntime } from '@/lib/core/intelligence/runtime/intelligence.runtime';
import { AnalysisInput } from '@/lib/core/intelligence/contracts/analysis.contract';

export async function analyzeCVWithAI(cvText: string, jobTitle: string, jobDesc: string) {
  // التحقق من المتغيرات البيئية الضرورية قبل بدء المعالجة
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return { success: false, error: 'إعدادات OpenAI_API_KEY غير مكتملة على الخادم' };
  }

  // التحقق من مدخلات السيرة الذاتية
  const cleanCvText = cvText?.trim();
  if (!cleanCvText || cleanCvText.length < 50) {
    return { success: false, error: 'نص السيرة الذاتية قصير جداً (أقل من 50 حرفاً)' };
  }

  try {
    // إعداد المدخلات طبقاً للـ Contract الموحد في النظام
    const input: AnalysisInput = {
      cvText: cleanCvText,
      jobTitle: jobTitle?.trim() || '',
      jobDescription: jobDesc?.trim() || '',
    };

    // استدعاء محرك الذكاء الاصطناعي والمطابقة المركزي (Single Source of Truth)
    const result = await IntelligenceRuntime.analyze(input);

    // إرجاع النتيجة بشكل منسق وآمن بالكامل للواجهة الأمامية
    return {
      success: true,
      data: {
        skills: result.skills || [],
        atsScore: result.atsScore || 0,
        matchScore: result.matchScore || 0,
        matchedSkills: result.matchedSkills || [],
        missingSkills: result.missingSkills || [],
        recommendations: result.recommendations || []
      }
    };
  } catch (error: any) {
    console.error("[SERVER_ACTION_ANALYZE_CV_ERROR]:", error);
    return { 
      success: false, 
      error: error.message || 'حدث خطأ داخلي أثناء معالجة وتحليل السيرة الذاتية' 
    };
  }
}
