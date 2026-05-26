import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServer } from '@/lib/supabase/server';
import { createAIRuntime } from '@/lib/core/ai/create-runtime';
import { UnifiedExecutionEngine } from '@/lib/execution/unified-engine';

export async function POST(request: NextRequest) {
  try {
    const requestId = crypto.randomUUID();

    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'غير مصرح به، يرجى تسجيل الدخول أولاً للتحليل' },
        { status: 401 }
      );
    }

    const { cvText, job } = await request.json();
    if (!cvText || cvText.trim().length < 50) {
      return NextResponse.json(
        { success: false, error: 'نص السيرة الذاتية يجب أن يكون 50 حرفاً على الأقل' },
        { status: 400 }
      );
    }

    if (!job || !job.title || !job.description) {
      return NextResponse.json(
        { success: false, error: 'بيانات الوصف الوظيفي (المسمى والوصف) مطلوبة' },
        { status: 400 }
      );
    }

    const normalizedJob = {
      title: job.title.trim(),
      description: job.description.trim(),
      requirements: {
        skills: job.requirements?.skills || job.skills || []
      }
    };

    const aiRuntime = createAIRuntime();
    const executionEngine = new UnifiedExecutionEngine(aiRuntime);

    const result = await executionEngine.execute(cvText, normalizedJob, {
      requestId,
      userId: user.id
    });

    const { error: dbError } = await supabase
      .from('cv_analyses')
      .insert({
        user_id: user.id,
        job_title: normalizedJob.title,
        cv_text: cvText.trim(),
        ats_score: result.ats.score,
        match_score: result.match.score,
        matched_skills: result.match.matchedSkills,
        missing_skills: result.match.missingSkills,
        recommendations: result.ats.insights.recommendations,
        extracted_skills: result.semantic.skills.map(s => ({ name: s.name, level: s.confidence * 100 }))
      });

    if (dbError) {
      console.error("[AUTO_SAVE_UNIFIED_ANALYSIS_DATABASE_ERROR]:", dbError);
    }

    return NextResponse.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error("[UNIFIED_ANALYSIS_API_ROUTE_ERROR]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || 'حدث خطأ غير متوقع في محرك التحليل الموحد' },
      { status: 500 }
    );
  }
}
