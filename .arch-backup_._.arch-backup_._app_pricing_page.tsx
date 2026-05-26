"use client";

import { useState } from "react";

type PaymentMethod =
  | "card"
  | "vodafone_cash"
  | "orange_cash"
  | "fawry";

export default function PricingPage() {
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [phone, setPhone] = useState("");

  // =========================
  // HANDLE UPGRADE
  // =========================
  async function handleUpgrade() {
    try {
      setLoading(true);

      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: "demo-user", // لاحقًا من auth session
          method,
          phone: phone || undefined,
          plan: "pro",
        }),
      });

      const data = await res.json();

      if (!data?.data?.url) {
        throw new Error("Payment session failed");
      }

      // Redirect to payment gateway
      window.location.href = data.data.url;
    } catch (err) {
      console.error(err);
      alert("Failed to start payment session");
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      {/* HEADER */}
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold">Choose Your Plan</h1>
        <p className="text-zinc-400 mt-3">
          Unlock AI-powered career intelligence with Orion CV Pro
        </p>
      </div>

      {/* PRICING CARD */}
      <div className="max-w-md mx-auto mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold">Pro Plan</h2>

        <p className="text-zinc-400 mt-2">
          Unlimited AI insights, resume optimization, and job matching.
        </p>

        <div className="mt-6 text-3xl font-bold">
          $10 <span className="text-sm text-zinc-400">/ month</span>
        </div>

        {/* PAYMENT METHOD */}
        <div className="mt-6 space-y-3">
          <label className="text-sm text-zinc-400">
            Payment Method
          </label>

          <select
            value={method}
            onChange={(e) =>
              setMethod(e.target.value as PaymentMethod)
            }
            className="w-full p-3 bg-black border border-zinc-700 rounded-lg"
          >
            <option value="card">Visa / MasterCard</option>
            <option value="vodafone_cash">Vodafone Cash</option>
            <option value="orange_cash">Orange Cash</option>
            <option value="fawry">Fawry</option>
          </select>

          {/* PHONE INPUT (ONLY FOR WALLET/FORY) */}
          {method !== "card" && (
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full p-3 bg-black border border-zinc-700 rounded-lg"
            />
          )}

          {/* BUTTON */}
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-medium"
          >
            {loading ? "Processing..." : "Upgrade to Pro"}
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-3xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
          AI Resume Optimization
        </div>
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
          Job Matching Engine
        </div>
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
          Career Analytics
        </div>
      </div>
    </div>
  );
}
