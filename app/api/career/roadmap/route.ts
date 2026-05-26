import { NextResponse } from "next/server";
import { GeminiFree } from "@/lib/core/ai/gemini-free"; // استيراد المحرك المجاني الخالي من التكلفة
import { createSupabaseServer } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const { resume, targetRole } = await req.json();

    if (!resume || !targetRole) {
      return NextResponse.json(
        { success: false, error: "الرجاء توفير نص السيرة والمسمى المستهدف" },
        { status: 400 }
      );
    }

    const systemPrompt = `
You are Orion Career Roadmap AI.
Return a valid JSON object ONLY. No markdown, no explanations.

OUTPUT SCHEMA:
{
  "currentLevel": "string",
  "targetLevel": "string",
  "gapAnalysis": ["string"],
  "roadmap": [
    {
      "phase": "string",
      "duration": "string",
      "skills": ["string"],
      "actions": ["string"]
    }
  ],
  "prioritySkills": ["string"]
}
    `.trim();

    const userPrompt = `
RESUME:
${resume}

TARGET ROLE:
${targetRole}
    `.trim();

    // تشغيل الاستعلام بشكل آمن ومجاني 100% دون استهلاك دولارات OpenAI
    const parsed = await GeminiFree.generateJSON<any>(systemPrompt, userPrompt);

    if (!parsed) {
      return NextResponse.json(
        { success: false, error: "فشل نظام معالجة الخريطة الذكية" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      data: parsed,
    });
  } catch (err: any) {
    console.error("[CAREER_ROADMAP_API_ERROR]:", err);
    return NextResponse.json(
      { success: false, error: err.message || "حدث خطأ في توليد الخريطة" },
      { status: 500 }
    );
  }
}
