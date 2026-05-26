import { NextResponse } from "next/server";
import { Logger } from "@/lib/core/system/logger";
import { Trace } from "@/lib/core/system/trace";
import { TraceStore } from "@/lib/core/system/trace-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const requestId = crypto.randomUUID();
  const logger = new Logger({ requestId });
  const trace = new Trace(requestId);

  trace.start("observability_api");
  logger.info({ scope: "api.observability.traces", message: "Trace listing started" });

  try {
    trace.start("trace_fetch");
    const traces = await TraceStore.getAll();
    trace.end("trace_fetch", { total: traces.length });

    trace.end("observability_api");
    await trace.commit("success");

    return NextResponse.json({
      success: true,
      requestId,
      data: traces,
    });
  } catch (err: any) {
    trace.end("observability_api");
    await trace.commit("failed");

    return NextResponse.json({
      success: false,
      requestId,
      error: { code: "INTERNAL_ERROR", message: err.message || "Failed to load traces", severity: "critical" }
    }, { status: 500 });
  }
}
