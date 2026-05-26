import { supabaseServer } from "@/lib/supabase-server";

type UpgradeResult = {
  success: boolean;
  error?: string;
};

export async function upgradeUser(user_id: string): Promise<UpgradeResult> {
  try {
    if (!user_id) {
      return {
        success: false,
        error: "Missing user_id",
      };
    }

    // =========================
    // 1. CHECK CURRENT STATE
    // =========================
    const { data: existing, error: fetchError } = await supabaseServer
      .from("user_plans")
      .select("*")
      .eq("user_id", user_id)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      return {
        success: false,
        error: fetchError.message,
      };
    }

    // =========================
    // 2. IDENTITY: AVOID DUPLICATE UPGRADE
    // =========================
    if (existing?.plan === "pro") {
      return {
        success: true,
      };
    }

    // =========================
    // 3. UPSERT SAFE UPDATE
    // =========================
    const { error: updateError } = await supabaseServer
      .from("user_plans")
      .upsert(
        {
          user_id,
          plan: "pro",
          credits: 999999,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        }
      );

    if (updateError) {
      return {
        success: false,
        error: updateError.message,
      };
    }

    // =========================
    // 4. SUCCESS RESPONSE
    // =========================
    return {
      success: true,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || "Unexpected error",
    };
  }
}
