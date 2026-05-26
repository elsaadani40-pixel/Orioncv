import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";

export async function GET(req: Request) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const secureUserId = user.id;
    const { searchParams } = new URL(req.url);
    const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);
    const offset = parseInt(searchParams.get("offset") || "0");

    const { data, error } = await supabase
      .from("usage_logs")
      .select("*")
      .eq("user_id", secureUserId)
      .order("timestamp", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data || [],
      pagination: {
        limit,
        offset,
        next_offset: data && data.length === limit ? offset + limit : null,
      },
    });
  } catch (err: any) {
    console.error("LOGS_API_ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message || "حدث خطأ غير متوقع على الخادم" },
      { status: 500 }
    );
  }
}
