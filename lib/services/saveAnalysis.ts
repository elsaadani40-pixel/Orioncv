import { createClient } from '@/lib/supabase/client';

export interface AnalysisData {
  jobTitle: string;
  cvText: string;
  atsScore: number;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
  extractedSkills: any[];
}

export async function saveAnalysisToSupabase(data: AnalysisData) {
  const supabase = createClient();
  
  // الحصول على المستخدم الحالي
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.warn('⚠️ المستخدم غير مسجل دخول، لم يتم حفظ التحليل');
    return { success: false, error: 'User not authenticated' };
  }
  
  const { data: saved, error } = await supabase
    .from('cv_analyses')
    .insert({
      user_id: user.id,
      job_title: data.jobTitle,
      cv_text: data.cvText,
      ats_score: data.atsScore,
      match_score: data.matchScore,
      matched_skills: data.matchedSkills,
      missing_skills: data.missingSkills,
      recommendations: data.recommendations,
      extracted_skills: data.extractedSkills
    })
    .select()
    .single();
    
  if (error) {
    console.error('❌ فشل حفظ التحليل:', error);
    return { success: false, error: error.message };
  }
  
  return { success: true, data: saved };
}
