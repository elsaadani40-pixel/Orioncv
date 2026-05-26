import { NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/core/payments";
import { PaymentMethod } from "@/lib/core/payments/provider";
import { createSupabaseServer } from "@/lib/supabase/server";

type CheckoutRequest = {
  method?: PaymentMethod;
  phone?: string;
  plan?: "pro" | "enterprise";
};

export async function POST(req: Request) {
  try {
    const body: CheckoutRequest = await req.json();

    const supabase = await createSupabaseServer();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "غير مصرح به، يرجى تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const secureUserId = user.id;
    const method: PaymentMethod = body.method || "card";

    const provider = getPaymentProvider();
    const plan = body.plan || "pro";

    const amountMap = { pro: 10, enterprise: 25 };
    const amount = amountMap[plan];

    if (!amount) {
      return NextResponse.json(
        { success: false, error: "Invalid plan" },
        { status: 400 }
      );
    }

    const session = await provider.createCheckoutSession({
      user_id: secureUserId,
      plan,
      amount,
      method,
      phone: body.phone,
    });

    return NextResponse.json({
      success: true,
      data: {
        url: session.url,
        session_id: session.id,
        plan,
        amount,
        method,
      },
    });
  } catch (err: any) {
    console.error("CHECKOUT_ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Checkout failed" },
      { status: 500 }
    );
  }
}
