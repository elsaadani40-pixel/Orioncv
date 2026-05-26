import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

export async function GET(req: Request) {
  try {
    // =========================
    // 1. USER ID (TEMP - WILL BE AUTH LATER)
    // =========================
    const user_id = "demo-user";

    if (!user_id) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing user_id",
        },
        { status: 400 }
      );
    }

    // =========================
    // 2. FETCH USER PLAN
    // =========================
    const { data, error } = await supabaseServer
      .from("user_plans")
      .select("*")
      .eq("user_id", user_id)
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    // =========================
    // 3. DEFAULT PLAN IF NOT EXISTS
    // =========================
    if (!data) {
      const defaultPlan = {
        user_id,
        plan: "free",
        credits: 10,
        updated_at: new Date().toISOString(),
      };

      // optional: create user plan automatically
      await supabaseServer.from("user_plans").insert(defaultPlan);

      return NextResponse.json({
        success: true,
        data: defaultPlan,
      });
    }

    // =========================
    // 4. RETURN EXISTING PLAN
    // =========================
    return NextResponse.json({
      success: true,
      data: {
        user_id: data.user_id,
        plan: data.plan,
        credits: data.credits,
        updated_at: data.updated_at,
      },
    });
  } catch (err: any) {
    console.error("PLAN_API_ERROR:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message || "Server error",
      },
      { status: 500 }
    );
  }
}
