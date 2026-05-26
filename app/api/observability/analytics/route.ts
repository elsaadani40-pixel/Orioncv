import { NextResponse } from "next/server";
import { TraceStore } from "@/lib/core/system/trace-store";

export const dynamic = "force-dynamic";

type AnalyticsResponse = {
  total: number;
  success: number;
  failed: number;
  successRate: number;
  avgDuration: number;
  avgSteps: number;
};

export async function GET() {
  try {
    const traces = await TraceStore.getAll();

    const total = traces.length;
    const success = traces.filter(t => t.status === "success").length;
    const failed = traces.filter(t => t.status === "failed").length;
    const successRate = total === 0 ? 0 : (success / total) * 100;

    const avgDuration = total === 0
      ? 0
      : traces.reduce((acc, t) => {
          const totalTime = t.steps.reduce((sum: number, step: any) => sum + (step.duration || 0), 0);
          return acc + totalTime;
        }, 0) / total;

    const avgSteps = total === 0
      ? 0
      : traces.reduce((acc, t) => acc + (t.steps?.length || 0), 0) / total;

    const response: AnalyticsResponse = {
      total,
      success,
      failed,
      successRate: Math.round(successRate),
      avgDuration: Math.round(avgDuration),
      avgSteps: Math.round(avgSteps),
    };

    return NextResponse.json({ success: true, data: response });
  } catch (error: any) {
    console.error("[ANALYTICS_API_ERROR]", error);
    return NextResponse.json(
      { success: false, error: { code: "ANALYTICS_ERROR", message: error?.message || "Failed to compute analytics" } },
      { status: 500 }
    );
  }
}
