import { supabase } from '@/lib/supabase/client'; // استيراد كائن العميل الموحد مباشرة
import { CareerMap } from './types';

export class CareerRepository {
  static async findByUserId(userId: string): Promise<CareerMap | null> {
    const { data, error } = await supabase
      .from('career_maps')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error || !data) return null;

    return {
      id: data.id,
      userId: data.user_id,
      recommendedJobs: data.recommended_jobs || [],
      recommendedCourses: data.recommended_courses || [],
      skillGaps: data.skill_gaps || [],
      lastAnalysisId: data.last_analysis_id,
      updatedAt: data.updated_at ? new Date(data.updated_at) : undefined,
      createdAt: data.created_at ? new Date(data.created_at) : undefined,
    };
  }

  static async upsert(map: CareerMap): Promise<CareerMap | null> {
    const { data, error } = await supabase
      .from('career_maps')
      .upsert({
        user_id: map.userId,
        recommended_jobs: map.recommendedJobs,
        recommended_courses: map.recommendedCourses,
        skill_gaps: map.skillGaps,
        last_analysis_id: map.lastAnalysisId,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id' })
      .select()
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      userId: data.user_id,
      recommendedJobs: data.recommended_jobs,
      recommendedCourses: data.recommended_courses,
      skillGaps: data.skill_gaps,
      lastAnalysisId: data.last_analysis_id,
      updatedAt: new Date(data.updated_at),
    };
  }
}
