import { NextRequest, NextResponse } from "next/server";
import { improveResume } from "@/lib/core/ai/openai";
import { analyzeResume } from "@/lib/core/ai/breakdown";
import { ResumeService } from "@/lib/services/resume/resume.service";
import { createSupabaseServer } from "@/lib/supabase/server";

type ImproveRequestBody = {
  resumeText: string;
};

export async function POST(req: NextRequest) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const contentType = req.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      return NextResponse.json(
        { success: false, error: "Content-Type must be application/json" },
        { status: 400 }
      );
    }

    const body = (await req.json()) as ImproveRequestBody;
    const resumeText = body?.resumeText?.trim();

    if (!resumeText) {
      return NextResponse.json(
        { success: false, error: "نص السيرة الذاتية مطلوب" },
        { status: 400 }
      );
    }

    if (resumeText.length < 50) {
      return NextResponse.json(
        { success: false, error: "نص السيرة الذاتية قصير جداً (50 حرفاً كحد أدنى)" },
        { status: 400 }
      );
    }

    const improvedResume = await improveResume(resumeText);
    const analysis = analyzeResume(resumeText);

    await ResumeService.saveResume(
      user.id,
      resumeText,
      improvedResume,
      analysis.score
    );

    return NextResponse.json({
      success: true,
      data: {
        improvedResume,
        ats: {
          score: analysis.score,
          strengths: analysis.strengths,
          weaknesses: analysis.weaknesses,
          keywords: analysis.keywords,
          missingKeywords: analysis.missingKeywords,
          recommendations: analysis.recommendations,
        },
        metadata: {
          analyzedAt: new Date().toISOString(),
          version: "v1",
        },
      },
    }, { status: 200 });

  } catch (error: any) {
    console.error("[AI_IMPROVE_ROUTE_ERROR]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "فشلت عملية تحليل وتحسين السيرة الذاتية" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { success: false, error: "طريقة الاستعلام GET غير مدعومة" },
    { status: 405 }
  );
}
