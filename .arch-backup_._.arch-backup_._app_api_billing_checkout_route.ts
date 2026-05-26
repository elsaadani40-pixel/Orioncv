import { NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/core/payments";
import { PaymentMethod } from "@/lib/core/payments/provider";

// =========================
// REQUEST TYPE
// =========================
type CheckoutRequest = {
  user_id: string;
  method?: PaymentMethod;
  phone?: string;
  plan?: "pro" | "enterprise";
};

export async function POST(req: Request) {
  try {
    const body: CheckoutRequest = await req.json();

    // =========================
    // 1. VALIDATION
    // =========================
    if (!body.user_id) {
      return NextResponse.json(
        { error: "Missing user_id" },
        { status: 400 }
      );
    }

    const method: PaymentMethod = body.method || "card";

    // =========================
    // 2. GET PAYMENT PROVIDER
    // =========================
    const provider = getPaymentProvider();

    // =========================
    // 3. BUSINESS RULES
    // =========================
    const plan = body.plan || "pro";

    const amountMap = {
      pro: 10,
      enterprise: 25,
    };

    const amount = amountMap[plan];

    if (!amount) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    // =========================
    // 4. CREATE PAYMENT SESSION
    // =========================
    const session = await provider.createCheckoutSession({
      user_id: body.user_id,
      plan,
      amount,
      method,
      phone: body.phone,
    });

    // =========================
    // 5. RETURN PAYMENT LINK
    // =========================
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
      {
        success: false,
        error: err.message || "Checkout failed",
      },
      { status: 500 }
    );
  }
}
