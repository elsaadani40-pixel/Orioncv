import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Next.js 16: تصدير دالة الـ proxy الافتراضية بدقة وأمان عالي
export default async function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;

  // حارس بوابات الـ AI لحظر طلبات الإغراق والتلاعب بالـ APIs المكلفة مالياً
  if (
    path.startsWith("/api/analyze") ||
    path.startsWith("/api/copilot") ||
    path.startsWith("/api/career/roadmap")
  ) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return req.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              req.cookies.set(name, value);
              res.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    // فحص صلاحية الجلسة على الـ Edge قبل تمرير المعاملة لمحركات الذكاء الاصطناعي
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access - Please log in" },
        { status: 401 }
      );
    }
  }

  return res;
}

// تشغيل حارس الـ proxy حصرياً على مسارات الذكاء الاصطناعي
export const config = {
  matcher: [
    "/api/analyze/:path*",
    "/api/copilot/:path*",
    "/api/career/roadmap/:path*"
  ],
};
