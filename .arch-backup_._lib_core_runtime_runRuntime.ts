import { buildContext } from "@/lib/core/context/buildContext";
import { runAI } from "@/lib/core/ai/runAI";
import { runTool } from "@/lib/core/tools/runTool";
import { route } from "./route";

import { getUserPlan } from "@/lib/core/billing/userPlan";
import { canUseAI, deductCredit } from "@/lib/core/billing/credits";
import { supabaseServer } from "@/lib/supabase-server";

// =========================
// RESPONSE TYPE
// =========================
type RuntimeResponse = {
  success: boolean;
  data?: any;
  error?: string;
};

export async function runRuntime(
  user_id: string,
  query: string
): Promise<RuntimeResponse> {
  try {
    // =========================
    // 1. BUILD CONTEXT
    // =========================
    const baseContext = await buildContext(user_id);
    const plan = await getUserPlan(user_id);

    const context = {
      user_id,
      query,
      plan,
      ...baseContext,
    };

    // =========================
    // 2. BILLING GUARD (CRITICAL LAYER)
    // =========================
    if (!canUseAI(plan)) {
      return {
        success: false,
        error: "No credits left. Please upgrade your plan.",
        data: {
          route: "blocked",
        },
      };
    }

    // =========================
    // 3. ROUTING (AI vs Tool)
    // =========================
    const decision = route(query);

    let result: any = null;

    // =========================
    // 4. EXECUTION ENGINE
    // =========================
    if (decision === "ai") {
      result = await runAI(context, query);
    } else if (decision === "tool") {
      result = await runTool(query, user_id);
    } else {
      return {
        success: false,
        error: "Invalid route decision",
      };
    }

    // =========================
    // 5. CREDIT DEDUCTION (FREE USERS ONLY)
    // =========================
    const updatedPlan = deductCredit(plan);

    // =========================
    // 6. SYNC TO DATABASE (IMPORTANT)
    // =========================
    await supabaseServer
      .from("user_plans")
      .update({
        plan: updatedPlan.plan,
        credits: updatedPlan.credits,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", user_id);

    // =========================
    // 7. LOG USAGE (OPTIONAL BUT PRO)
    // =========================
    await supabaseServer.from("usage_logs").insert({
      user_id,
      query,
      route: decision,
      timestamp: new Date().toISOString(),
    });

    // =========================
    // 8. FINAL RESPONSE WRAPPER
    // =========================
    return {
      success: true,
      data: {
        route: decision,
        result,
        billing: {
          plan: updatedPlan.plan,
          credits: updatedPlan.credits,
        },
      },
    };
  } catch (err: any) {
    console.error("RUNTIME_ERROR:", err);

    return {
      success: false,
      error: err.message || "Runtime execution failed",
    };
  }
}
