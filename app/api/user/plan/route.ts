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

    const { data, error } = await supabase
      .from("user_plans")
      .select("*")
      .eq("user_id", secureUserId)
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    if (!data) {
      const defaultPlan = {
        user_id: secureUserId,
        plan: "free",
        credits: 10,
        updated_at: new Date().toISOString(),
      };
      await supabase.from("user_plans").insert(defaultPlan);
      return NextResponse.json({
        success: true,
        data: defaultPlan,
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        user_id: data.user_id,
        plan: data.plan,
        credits: data.credits,
        updated_at: data.updated_at,
      },
    });
  } catch (err: any) {
    console.error("PLAN_API_ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message || "حدث خطأ غير متوقع على الخادم" },
      { status: 500 }
    );
  }
}
