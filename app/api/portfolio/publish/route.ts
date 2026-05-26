import { NextRequest, NextResponse } from 'next/server';
import { PortfolioService } from '@/lib/core/product/portfolio/services/portfolio.service';
import { createSupabaseServer } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'غير مصرح به، يرجى تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    // استدعاء خدمة النشر (التي تقوم فقط بتحديث حالة isPublished في قاعدة البيانات)
    const url = await PortfolioService.publish(user.id);

    return NextResponse.json({ success: true, url });
  } catch (err: any) {
    console.error('[PORTFOLIO_PUBLISH_API_ERROR]', err);
    return NextResponse.json(
      { success: false, error: err.message || 'فشلت عملية نشر الموقع الشخصي' },
      { status: 500 }
    );
  }
}
