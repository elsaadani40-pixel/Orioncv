import { PaymentProvider } from "./provider";

export class PaymobProvider implements PaymentProvider {
  private apiKey = process.env.PAYMOB_API_KEY!;
  private integrationId = process.env.PAYMOB_INTEGRATION_ID!;
  private iframeId = process.env.PAYMOB_IFRAME_ID!;

  constructor() {
    if (!this.apiKey || !this.integrationId || !this.iframeId) {
      console.warn("⚠️ تحذير: إعدادات بوابة الدفع Paymob غير مكتملة في ملف المتغيرات البيئية .env");
    }
  }

  async createCheckoutSession({
    user_id,
    amount,
    method,
    phone,
  }: any) {
    try {
      // التوثيق باستخدام fetch المدمج في Next.js بدلاً من axios غير المثبت
      const authResponse = await fetch("https://accept.paymob.com/api/auth/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: this.apiKey }),
      });

      if (!authResponse.ok) {
        throw new Error("Paymob auth token request failed");
      }

      const authData = await authResponse.json();
      const token = authData.token;

      // تسجيل الطلب المالي عبر fetch
      const orderResponse = await fetch("https://accept.paymob.com/api/ecommerce/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auth_token: token,
          delivery_needed: false,
          amount_cents: amount * 100,
          currency: "EGP",
          merchant_order_id: user_id,
        })
      });

      if (!orderResponse.ok) {
        throw new Error("Paymob order creation failed");
      }

      const orderData = await orderResponse.json();
      const orderId = orderData.id;

      // توليد مفتاح الدفع الموجه للعميل عبر fetch
      const keyResponse = await fetch("https://accept.paymob.com/api/acceptance/payment_keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auth_token: token,
          amount_cents: amount * 100,
          order_id: orderId,
          billing_data: {
            first_name: "User",
            last_name: "Orion",
            email: "user@orion.ai",
            phone_number: phone || "00000000000",
            country: "EG",
          },
          integration_id: this.integrationId,
        })
      });

      if (!keyResponse.ok) {
        throw new Error("Paymob payment key generation failed");
      }

      const keyData = await keyResponse.json();

      return {
        id: orderId,
        url: `https://accept.paymob.com/api/acceptance/iframes/${this.iframeId}?payment_token=${keyData.token}`,
      };
    } catch (error: any) {
      console.error("[PAYMOB_PROVIDER_ERROR]:", error.message);
      throw new Error("فشل إنشاء جلسة الدفع، يرجى التحقق من الإعدادات ومحاولة الاتصال مجدداً.");
    }
  }
}
