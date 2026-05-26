import { NextResponse } from "next/server";
import { upgradeUser } from "@/lib/core/billing/upgradeUser";
import { supabaseServer } from "@/lib/supabase-server";

// =========================
// TYPES (Paymob-like payload)
// =========================
type WebhookPayload = {
  success?: boolean;
  transaction?: {
    success?: boolean;
  };
  merchant_order_id?: string;
  order?: {
    id?: string;
  };
  amount_cents?: number;
  payment_method?: string;
};

export async function POST(req: Request) {
  try {
    const body: WebhookPayload = await req.json();

    // =========================
    // 1. VERIFY PAYMENT SUCCESS
    // =========================
    const isSuccess =
      body?.success === true ||
      body?.transaction?.success === true;

    if (!isSuccess) {
      return NextResponse.json({
        received: true,
        status: "ignored_failed_payment",
      });
    }

    // =========================
    // 2. EXTRACT USER ID
    // =========================
    const user_id = body?.merchant_order_id;

    if (!user_id) {
      return NextResponse.json(
        { error: "Missing user_id" },
        { status: 400 }
      );
    }

    // =========================
    // 3. IDEMPOTENCY CHECK
    // (prevent double upgrade)
    // =========================
    const { data: existing } = await supabaseServer
      .from("payments")
      .select("*")
      .eq("user_id", user_id)
      .eq("status", "paid")
      .maybeSingle();

    if (existing) {
      return NextResponse.json({
        success: true,
        message: "Already processed",
      });
    }

    // =========================
    // 4. STORE PAYMENT RECORD
    // =========================
    await supabaseServer.from("payments").insert({
      user_id,
      provider: "paymob",
      method: body?.payment_method || "unknown",
      amount: body?.amount_cents || 0,
      status: "paid",
    });

    // =========================
    // 5. UPGRADE USER (CORE LOGIC)
    // =========================
    const result = await upgradeUser(user_id);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Upgrade failed",
          details: result.error,
        },
        { status: 500 }
      );
    }

    // =========================
    // 6. LOG SUCCESS
    // =========================
    console.log("USER_UPGRADED:", {
      user_id,
      timestamp: new Date().toISOString(),
    });

    // =========================
    // 7. RESPONSE
    // =========================
    return NextResponse.json({
      success: true,
      message: "User upgraded successfully",
    });
  } catch (err: any) {
    console.error("WEBHOOK_ERROR:", err);

    return NextResponse.json(
      {
        error: err.message || "Webhook error",
      },
      { status: 500 }
    );
  }
}
