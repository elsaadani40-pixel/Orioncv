import { NextResponse } from "next/server";
import { upgradeUser } from "@/lib/core/billing/upgradeUser";
import { createSupabaseServer } from "@/lib/supabase/server";
import crypto from "crypto";

type WebhookPayload = {
  success?: boolean;
  id?: number;
  pending?: boolean;
  amount_cents?: number;
  currency?: string;
  created_at?: string;
  is_auth?: boolean;
  is_capture?: boolean;
  is_voided?: boolean;
  is_refunded?: boolean;
  is_3d_secure?: boolean;
  integration_id?: number;
  has_parent_transaction?: boolean;
  error_occured?: boolean;
  is_standalone_payment?: boolean;
  owner?: number;
  order?: { id?: number };
  source_data?: { pan?: string; sub_type?: string; type?: string };
  merchant_order_id?: string;
};

function verifyPaymobHmac(payload: WebhookPayload, hmacFromUrl: string): boolean {
  const hmacSecret = process.env.PAYMOB_HMAC_SECRET;
  if (!hmacSecret) {
    console.error("⚠️ PAYMOB_HMAC_SECRET غير معرّف في المتغيرات البيئية");
    return false;
  }

  const stringToSign = [
    payload.amount_cents,
    payload.created_at,
    payload.currency,
    payload.error_occured ? "true" : "false",
    payload.has_parent_transaction ? "true" : "false",
    payload.id,
    payload.integration_id,
    payload.is_3d_secure ? "true" : "false",
    payload.is_auth ? "true" : "false",
    payload.is_capture ? "true" : "false",
    payload.is_refunded ? "true" : "false",
    payload.is_standalone_payment ? "true" : "false",
    payload.is_voided ? "true" : "false",
    payload.order?.id,
    payload.owner,
    payload.pending ? "true" : "false",
    payload.source_data?.pan,
    payload.source_data?.sub_type,
    payload.source_data?.type,
    payload.success ? "true" : "false",
  ].join("");

  const calculatedHmac = crypto
    .createHmac("sha512", hmacSecret)
    .update(stringToSign)
    .digest("hex");

  return calculatedHmac === hmacFromUrl;
}

export async function POST(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const hmacFromUrl = searchParams.get("hmac");
    const body: WebhookPayload = await req.json();

    if (!hmacFromUrl) {
      return NextResponse.json({ error: "Unauthorized access - Missing HMAC signature" }, { status: 401 });
    }

    const isAuthentic = verifyPaymobHmac(body, hmacFromUrl);
    if (!isAuthentic) {
      return NextResponse.json({ error: "Invalid signature - Fraud detected" }, { status: 403 });
    }

    const isSuccess = body?.success === true;
    if (!isSuccess) {
      return NextResponse.json({ received: true, status: "ignored_failed_payment" });
    }

    const user_id = body?.merchant_order_id;
    if (!user_id) {
      return NextResponse.json({ error: "Missing user_id" }, { status: 400 });
    }

    const supabase = await createSupabaseServer();

    const { data: existing } = await supabase
      .from("payments")
      .select("*")
      .eq("user_id", user_id)
      .eq("status", "paid")
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ success: true, message: "Already processed" });
    }

    await supabase.from("payments").insert({
      user_id,
      provider: "paymob",
      method: body?.source_data?.type || "unknown",
      amount: body?.amount_cents || 0,
      status: "paid",
    });

    const result = await upgradeUser(user_id);
    if (!result.success) {
      return NextResponse.json({ error: "Upgrade failed", details: result.error }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "User upgraded successfully" });
  } catch (err: any) {
    console.error("WEBHOOK_ERROR:", err);
    return NextResponse.json({ error: err.message || "Webhook error" }, { status: 500 });
  }
}
