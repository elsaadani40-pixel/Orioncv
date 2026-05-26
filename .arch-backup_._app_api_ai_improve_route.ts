import { NextRequest, NextResponse } from "next/server";

import { improveResume } from "@/lib/core/ai/openai";
import { analyzeResume } from "@/lib/core/ai/breakdown";
import { saveResumeAnalysis } from "@/lib/db/resumes";

type ImproveRequestBody = {
  resumeText: string;
};

type ApiResponse = {
  success: boolean;
  data?: any;
  error?: string;
};

function badRequest(message: string) {
  return NextResponse.json<ApiResponse>(
    {
      success: false,
      error: message,
    },
    {
      status: 400,
    }
  );
}

function internalError(message = "Internal server error") {
  return NextResponse.json<ApiResponse>(
    {
      success: false,
      error: message,
    },
    {
      status: 500,
    }
  );
}

export async function POST(req: NextRequest) {
  try {
    // Validate content type
    const contentType =
      req.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      return badRequest(
        "Content-Type must be application/json"
      );
    }

    // Parse request body
    const body =
      (await req.json()) as ImproveRequestBody;

    const resumeText = body?.resumeText?.trim();

    // Validate input
    if (!resumeText) {
      return badRequest(
        "Resume text is required"
      );
    }

    if (resumeText.length < 50) {
      return badRequest(
        "Resume content is too short"
      );
    }

    // AI Resume Improvement
    const improvedResume =
      await improveResume(resumeText);

    // ATS + Resume Intelligence
    const analysis =
      analyzeResume(resumeText);

    // Save analysis
    await saveResumeAnalysis({
      resumeText,
      improvedText: improvedResume,
      score: analysis.score,
    });

    // Structured response
    return NextResponse.json<ApiResponse>(
      {
        success: true,

        data: {
          improvedResume,

          ats: {
            score: analysis.score,
            strengths:
              analysis.strengths,
            weaknesses:
              analysis.weaknesses,
            keywords:
              analysis.keywords,
            missingKeywords:
              analysis.missingKeywords,
            recommendations:
              analysis.recommendations,
          },

          metadata: {
            analyzedAt:
              new Date().toISOString(),
            version: "v1",
          },
        },
      },
      {
        status: 200,
      }
    );
  } catch (error: any) {
    console.error(
      "[AI_IMPROVE_ROUTE_ERROR]",
      error
    );

    return internalError(
      error?.message ||
        "Failed to analyze resume"
    );
  }
}

// Block unsupported methods
export async function GET() {
  return badRequest(
    "GET method is not supported"
  );
}
