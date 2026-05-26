"use client";

import { useEffect, useState } from "react";

type UserPlan = {
  plan: "free" | "pro" | "enterprise";
  credits: number;
};

type UsageLog = {
  id: string;
  query: string;
  route: string;
  timestamp: string;
};

export default function DashboardPage() {
  const [plan, setPlan] = useState<UserPlan | null>(null);
  const [logs, setLogs] = useState<UsageLog[]>([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH USER DATA
  // =========================
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        // user plan
        const planRes = await fetch("/api/user/plan");
        const planData = await planRes.json();

        // usage logs
        const logsRes = await fetch("/api/user/logs");
        const logsData = await logsRes.json();

        setPlan(planData.data);
        setLogs(logsData.data || []);
      } catch (err) {
        console.error("Dashboard load error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // =========================
  // LOADING STATE
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-zinc-400 mt-1">
          Welcome back to Orion CV
        </p>

        {/* PLAN CARD */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-sm text-zinc-400">Current Plan</p>
            <p className="text-xl font-bold mt-1">
              {plan?.plan?.toUpperCase()}
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-sm text-zinc-400">Credits Left</p>
            <p className="text-xl font-bold mt-1">
              {plan?.credits ?? 0}
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-sm text-zinc-400">Upgrade</p>

            {plan?.plan === "free" ? (
              <a
                href="/pricing"
                className="inline-block mt-2 text-blue-500"
              >
                Upgrade to Pro →
              </a>
            ) : (
              <p className="text-green-500 mt-2">Active</p>
            )}
          </div>
        </div>

        {/* USAGE LOGS */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">
            Recent AI Activity
          </h2>

          <div className="space-y-3">
            {logs.length === 0 && (
              <p className="text-zinc-500">
                No activity yet.
              </p>
            )}

            {logs.map((log) => (
              <div
                key={log.id}
                className="p-4 bg-zinc-900 border border-zinc-800 rounded-lg"
              >
                <p className="text-sm">{log.query}</p>

                <div className="flex justify-between text-xs text-zinc-500 mt-2">
                  <span>Route: {log.route}</span>
                  <span>
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {plan?.plan === "free" && (
          <div className="mt-10 p-6 bg-blue-600/10 border border-blue-600 rounded-xl">
            <h3 className="text-lg font-semibold">
              Unlock full AI power
            </h3>
            <p className="text-zinc-400 mt-1">
              Upgrade to Pro for unlimited AI analysis
            </p>

            <a
              href="/pricing"
              className="inline-block mt-3 bg-blue-600 px-4 py-2 rounded-lg"
            >
              Upgrade Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
