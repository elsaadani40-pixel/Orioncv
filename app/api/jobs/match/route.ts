import { NextRequest, NextResponse } from "next/server";
import { JobMatchingEngine } from "@/lib/core/matching/services/job-matching.engine";
import { createSupabaseServer } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cvId, job } = body;

    if (!cvId || !job || !job.requirements?.skills) {
      return NextResponse.json(
        { success: false, error: "cvId and job requirements are required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServer();

    const { data: cvData, error: cvError } = await supabase
      .from("user_cvs")
      .select("*")
      .eq("id", cvId)
      .single();

    if (cvError || !cvData) {
      return NextResponse.json(
        { success: false, error: "Failed to fetch CV data or CV not found" },
        { status: 404 }
      );
    }

    const engine = new JobMatchingEngine();

    const semanticProfile = {
      id: `semantic_${cvId}` as const,
      rawText: cvData.summary || "",
      skills: (cvData.skills || []).map((s: string, idx: number) => ({
        id: `semantic_skill_${idx}` as const,
        name: s,
        confidence: 0.8,
        source: "explicit" as const,
      })),
      experiences: (cvData.experiences || []).map((exp: any, idx: number) => ({
        id: `semantic_exp_${idx}` as const,
        title: exp.title,
        industry: "",
        responsibilities: [exp.description || ""],
        extractedSkills: [],
        confidence: 0.8,
      })),
      overallConfidence: 0.8,
      createdAt: new Date().toISOString(),
      version: "v3" as const,
    };

    const matchResult = engine.match(semanticProfile, job);

    return NextResponse.json({
      success: true,
      data: matchResult,
    });
  } catch (err: any) {
    console.error("[JOBS_MATCH_API_ERROR]", err);
    return NextResponse.json(
      { success: false, error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
