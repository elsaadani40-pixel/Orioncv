import { createSupabaseServer } from "@/lib/supabase/server";

type UpgradeResult = {
  success: boolean;
  error?: string;
};

export async function upgradeUser(user_id: string): Promise<UpgradeResult> {
  try {
    if (!user_id) {
      return { success: false, error: "Missing user_id" };
    }

    const supabase = await createSupabaseServer();

    const { data: existing, error: fetchError } = await supabase
      .from("user_plans")
      .select("*")
      .eq("user_id", user_id)
      .maybeSingle();

    if (fetchError) {
      return { success: false, error: fetchError.message };
    }

    if (existing?.plan === "pro") {
      return { success: true };
    }

    const { error: updateError } = await supabase
      .from("user_plans")
      .upsert(
        {
          user_id,
          plan: "pro",
          credits: 999999,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

    if (updateError) {
      return { success: false, error: updateError.message };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Unexpected error" };
  }
}
