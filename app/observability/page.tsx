"use client";

import { useEffect, useState } from "react";

// =========================
// DOMAIN TYPES
// =========================

type TraceStatus = "success" | "failed";

type TraceStep = {
  name: string;
  duration: number;
  timestamp: string;
};

type TraceRecord = {
  requestId: string;
  status: TraceStatus;
  steps: TraceStep[];
  createdAt: string;
};

type TraceApiResponse = {
  success: boolean;
  requestId: string;
  data?: TraceRecord[];
  error?: {
    code: string;
    message: string;
    severity: string;
  };
};

// =========================
// PAGE
// =========================

export default function ObservabilityDashboardPage() {
  const [traces, setTraces] = useState<TraceRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [error, setError] = useState<string | null>(
    null
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadTraces() {
      try {
        setLoading(true);

        const response = await fetch(
          "/api/observability/traces",
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const result: TraceApiResponse =
          await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.error?.message ||
              "Failed to load traces"
          );
        }

        setTraces(result.data || []);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError(
            err.message ||
              "Unexpected dashboard failure"
          );
        }
      } finally {
        setLoading(false);
      }
    }

    loadTraces();

    return () => {
      controller.abort();
    };
  }, []);

  // =========================
  // LOADING STATE
  // =========================

  if (loading) {
    return (
      <main className="p-6">
        <h1 className="text-xl font-semibold">
          Loading observability data...
        </h1>
      </main>
    );
  }

  // =========================
  // ERROR STATE
  // =========================

  if (error) {
    return (
      <main className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <h2 className="text-lg font-semibold text-red-700">
            Observability Failure
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // SUCCESS STATE
  // =========================

  return (
    <main className="min-h-screen bg-white p-6">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}

        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">
            Observability Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Runtime traces and execution visibility
          </p>
        </div>

        {/* METRICS */}

        <div className="mb-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
          <div className="text-sm text-gray-500">
            Total traces
          </div>

          <div className="mt-1 text-3xl font-semibold">
            {traces.length}
          </div>
        </div>

        {/* TRACE LIST */}

        <div className="space-y-4">
          {traces.map((trace) => (
            <div
              key={trace.requestId}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">
                    {trace.requestId}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {trace.createdAt}
                  </p>
                </div>

                <div
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    trace.status === "success"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {trace.status}
                </div>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4">
                <div className="mb-2 text-sm font-medium text-gray-700">
                  Execution Steps
                </div>

                <div className="space-y-2">
                  {trace.steps.map((step) => (
                    <div
                      key={`${trace.requestId}-${step.name}`}
                      className="flex items-center justify-between rounded-xl border border-gray-100 px-3 py-2"
                    >
                      <div className="text-sm">
                        {step.name}
                      </div>

                      <div className="text-xs text-gray-500">
                        {step.duration}ms
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
