import { NextResponse } from "next/server";

import { AppError } from "@/lib/core/system/errors";
import { Logger } from "@/lib/core/system/logger";
import { Trace } from "@/lib/core/system/trace";
import { TraceStore } from "@/lib/core/system/trace-store";

// =========================
// RESPONSE CONTRACTS
// =========================

type ErrorResponse = {
  success: false;
  requestId: string;
  error: {
    code: string;
    message: string;
    severity: string;
  };
};

type SuccessResponse = {
  success: true;
  requestId: string;
  data: unknown;
};

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// =========================
// GET TRACE DETAILS
// =========================

export async function GET(
  _: Request,
  context: RouteContext
) {
  const requestId = crypto.randomUUID();

  const logger = new Logger({
    requestId,
  });

  const trace = new Trace(requestId);

  trace.start("trace_details_api");

  logger.info({
    scope: "api.observability.trace-details",
    message: "Trace details request started",
  });

  try {
    // =========================
    // RESOLVE PARAMS
    // =========================

    trace.start("resolve_params");

    const { id } = await context.params;

    if (!id || typeof id !== "string") {
      throw new AppError({
        code: "BAD_REQUEST",
        message: "Invalid trace id",
        severity: "medium",
      });
    }

    trace.end("resolve_params");

    // =========================
    // FETCH TRACE
    // =========================

    trace.start("fetch_trace");

    const traceRecord =
      await TraceStore.get(id);

    trace.end("fetch_trace");

    // =========================
    // NOT FOUND
    // =========================

    if (!traceRecord) {
      throw new AppError({
        code: "NOT_FOUND",
        message: "Trace record not found",
        severity: "low",
      });
    }

    // =========================
    // SUCCESS
    // =========================

    trace.end("trace_details_api");

    await trace.commit("success");

    logger.info({
      scope: "api.observability.trace-details",
      message: "Trace details loaded",
      data: {
        traceId: id,
      },
    });

    const response: SuccessResponse = {
      success: true,
      requestId,
      data: traceRecord,
    };

    return NextResponse.json(response, {
      status: 200,
    });
  } catch (err: unknown) {
    // =========================
    // TRACE FAILURE
    // =========================

    trace.end("trace_details_api");

    await trace.commit("failed");

    // =========================
    // NORMALIZE ERROR
    // =========================

    const error =
      err instanceof AppError
        ? err
        : new AppError({
            code: "INTERNAL_ERROR",
            message:
              "Failed to retrieve trace details",
            severity: "critical",
            details: err,
          });

    logger.error({
      scope: "api.observability.trace-details",
      message: "Trace details request failed",
      data: {
        code: error.code,
        message: error.message,
      },
    });

    const response: ErrorResponse = {
      success: false,
      requestId,
      error: {
        code: error.code,
        message: error.message,
        severity: error.severity,
      },
    };

    const statusCode =
      error.code === "NOT_FOUND"
        ? 404
        : error.code === "BAD_REQUEST"
        ? 400
        : 500;

    return NextResponse.json(response, {
      status: statusCode,
    });
  }
}
