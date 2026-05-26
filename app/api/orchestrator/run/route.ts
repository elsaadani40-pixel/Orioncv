import { NextResponse } from "next/server";
import { createOrchestrator } from "@/lib/core/orchestrator/run"; // استيراد المحرك الموحد
import { createSupabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json();

    // تشغيل محرك الأوركسترا الموحد والذكي (Orion CV Core Engine)
    const orchestrator = createOrchestrator();
    const result = await orchestrator.execute({
      meta: {
        requestId: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        version: "v1",
      },
      cvText: body.input?.resumeText || "",
      job: {
        title: body.input?.job?.title || "",
        description: body.input?.job?.description || "",
        requirements: {
          skills: body.input?.job?.requiredSkills || []
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (err: any) {
    console.error("[ORCHESTRATOR_RUN_API_ERROR]:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Execution failed" },
      { status: 500 }
    );
  }
}
