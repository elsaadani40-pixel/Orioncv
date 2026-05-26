import { createSupabaseServer } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: cvs } = await supabase
      .from('user_cvs')
      .select('id, full_name, title, created_at, updated_at')
      .eq('user_id', user.id);

    const { data: analyses } = await supabase
      .from('cv_analyses')
      .select('ats_score, match_score, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });

    const totalCVs = cvs?.length || 0;
    const lastActive = cvs?.[0]?.updated_at || null;
    const avgATSScore = analyses && analyses.length > 0
      ? Math.round(analyses.reduce((sum, a) => sum + (a.ats_score || 0), 0) / analyses.length)
      : 0;

    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    const activityData = last7Days.map(day => {
      const count = analyses?.filter(a => a.created_at?.startsWith(day)).length || 0;
      return count;
    });

    const scoreRanges = { '0-30': 0, '31-60': 0, '61-80': 0, '81-100': 0 };
    analyses?.forEach(a => {
      const score = a.ats_score || 0;
      if (score <= 30) scoreRanges['0-30']++;
      else if (score <= 60) scoreRanges['31-60']++;
      else if (score <= 80) scoreRanges['61-80']++;
      else scoreRanges['81-100']++;
    });

    let recommendations = [];
    const latestAnalysis = analyses?.[analyses.length - 1];
    
    if (latestAnalysis) {
      if (latestAnalysis.ats_score < 50) {
        recommendations.push("📉 درجة ATS منخفضة. حاول إضافة كلمات مفتاحية متعلقة بالوظيفة وتحسين التنسيق.");
      } else if (latestAnalysis.ats_score < 75) {
        recommendations.push("📈 درجة ATS جيدة. يمكنك تحسينها بإضافة مشاريع عملية وشهادات مهنية.");
      } else {
        recommendations.push("🎉 درجة ATS ممتازة! شارك سيرتك الذاتية مع شركات أحلامك.");
      }
      if (latestAnalysis.match_score && latestAnalysis.match_score < 50) {
        recommendations.push("⚙️ درجة توافق المهارات منخفضة. ركز على إضافة المهارات المطلوبة في الوظيفة.");
      }
    } else {
      recommendations.push("✨ قم بإنشاء سيرتك الذاتية الأولى وتحليلها للحصول على توصيات مخصصة.");
    }

    if (totalCVs === 0) {
      recommendations.unshift("🚀 لا توجد سير ذاتية بعد. ابدأ بإنشاء سيرتك الأولى من قسم 'CV Builder'.");
    } else if (totalCVs === 1) {
      recommendations.unshift("💡 لديك سيرة ذاتية واحدة. جرب إنشاء نسخة مختلفة لنفس الوظيفة لاختبار أفضل النتائج.");
    } else {
      recommendations.unshift("📚 لديك عدة سير ذاتية. قارن بين درجات ATS لكل منها وركز على الأفضل.");
    }

    return NextResponse.json({
      totalCVs,
      lastActive,
      avgATSScore,
      activityLabels: last7Days,
      activityData,
      scoreRanges,
      recommendations
    });
  } catch (err: any) {
    console.error("[STATS_API_ROUTE_ERROR]:", err);
    return NextResponse.json(
      { error: err.message || "حدث خطأ داخلي أثناء معالجة بيانات الإحصائيات" },
      { status: 500 }
    );
  }
}
