import { NextResponse } from "next/server";
import { buildContext } from "@/lib/core/services/context/buildContext";
import { formatContext } from "@/lib/core/services/context/formatContext";
import { runAI } from "@/lib/core/ai/runAI";
import { saveMemory } from "@/lib/core/services/memory/saveMemory";
import { createSupabaseServer } from "@/lib/supabase/server"; // استدعاء خادم التوثيق الآمن والحديث

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query) {
      return NextResponse.json(
        { success: false, error: "query is required" },
        { status: 400 }
      );
    }

    // بناء خادم التوثيق وقراءة الجلسة آلياً بشكل متوافق مع Next.js 16
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const userId = user.id;

    const [memoryRes, skillsRes, historyRes] = await Promise.all([
      supabase
        .from("user_memory")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),

      supabase
        .from("skills")
        .select("*")
        .eq("user_id", userId)
        .order("level", { ascending: false }),

      supabase
        .from("resumes")
        .select("score, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
    ]);

    const context = buildContext({
      memory: memoryRes.data || [],
      skills: skillsRes.data || [],
      history: historyRes.data || [],
    });

    const formatted = formatContext(context);
    const raw = await runAI(formatted, query);

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      return NextResponse.json(
        { success: false, error: "Invalid AI response format" },
        { status: 500 }
      );
    }

    await saveMemory(query, parsed);

    return NextResponse.json({
      success: true,
      data: parsed,
      meta: {
        userId,
        contextSize: {
          memory: context.memory.length,
          skills: context.skills.length,
          history: context.history.length,
        },
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "internal server error" },
      { status: 500 }
    );
  }
}
