import { NextRequest, NextResponse } from 'next/server';
import { PortfolioRepository } from '@/lib/core/product/portfolio/repositories/portfolio.repository';
import { createSupabaseServer } from '@/lib/supabase/server';

// GET: جلب محتوى الموقع الشخصي
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const portfolioId = searchParams.get('portfolioId');

    if (!portfolioId) {
      return NextResponse.json(
        { success: false, error: 'portfolioId is required' },
        { status: 400 }
      );
    }

    // جلب المحتوى (يحتوي على قيم افتراضية تلقائياً)
    const content = await PortfolioRepository.getContent(portfolioId);

    return NextResponse.json({ success: true, content });
  } catch (err: any) {
    console.error('[PORTFOLIO_CONTENT_GET_ERROR]', err);
    return NextResponse.json(
      { success: false, error: 'فشل تحميل محتوى الموقع الشخصي' },
      { status: 500 }
    );
  }
}

// POST: حفظ تحديثات المحتوى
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

    const body = await req.json();
    const { portfolioId, section, content } = body;

    if (!portfolioId || !section || content === undefined) {
      return NextResponse.json(
        { success: false, error: 'portfolioId, section, and content are required' },
        { status: 400 }
      );
    }

    // التحقق من ملكية المستخدم للمحفظة
    const portfolio = await PortfolioRepository.findById(portfolioId);
    if (!portfolio || portfolio.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: 'غير مصرح لك بتعديل هذا الموقع' },
        { status: 403 }
      );
    }

    await PortfolioRepository.upsertContent(portfolioId, section, content);

    return NextResponse.json({ success: true, message: 'تم الحفظ بنجاح' });
  } catch (err: any) {
    console.error('[PORTFOLIO_CONTENT_POST_ERROR]', err);
    return NextResponse.json(
      { success: false, error: err.message || 'فشل تحديث محتوى الموقع' },
      { status: 500 }
    );
  }
}
