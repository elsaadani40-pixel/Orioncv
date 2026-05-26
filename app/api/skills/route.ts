import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", user.id)
      .order("level", { ascending: false });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err: any) {
    console.error("[SKILLS_GET_ERROR]", err);
    return NextResponse.json(
      { success: false, error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { skill, action } = await req.json();

    if (!skill) {
      return NextResponse.json(
        { success: false, error: "Skill required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const secureUserId = user.id;

    // البحث عن مهارة المستخدم الحالي فقط (منع تداخل الحسابات)
    const { data: existing } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", secureUserId)
      .eq("name", skill)
      .maybeSingle();

    // إذا كانت المهارة غير موجودة لهذا المستخدم، نقوم بإنشائها وربطها به
    if (!existing) {
      const { data, error } = await supabase
        .from("skills")
        .insert({
          name: skill,
          level: 10,
          user_id: secureUserId,
        })
        .select()
        .single();

      if (error) throw error;

      return NextResponse.json({
        success: true,
        message: "Skill created",
        data,
      });
    }

    // حساب المستوى الجديد للمهارة الخاصة بالمستخدم الحالي
    let newLevel = existing.level;

    if (action === "improve") {
      newLevel = Math.min(100, newLevel + 10);
    }

    if (action === "decrease") {
      newLevel = Math.max(0, newLevel - 5);
    }

    // تحديث مهارة العميل الحالي فقط بأمان مع التحقق الإضافي من الملكية
    const { data, error } = await supabase
      .from("skills")
      .update({ level: newLevel })
      .eq("id", existing.id)
      .eq("user_id", secureUserId) // شرط أمان إضافي لحماية الصفوف من الاختراق
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err: any) {
    console.error("[SKILLS_POST_ERROR]", err);
    return NextResponse.json(
      { success: false, error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
