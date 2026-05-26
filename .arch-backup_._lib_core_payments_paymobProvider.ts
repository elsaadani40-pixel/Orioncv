import axios from "axios";
import { PaymentProvider } from "./provider";

export class PaymobProvider implements PaymentProvider {
  private apiKey = process.env.PAYMOB_API_KEY!;
  private integrationId = process.env.PAYMOB_INTEGRATION_ID!;

  async createCheckoutSession({
    user_id,
    amount,
    method,
    phone,
  }: any) {
    const auth = await axios.post(
      "https://accept.paymob.com/api/auth/tokens",
      {
        api_key: this.apiKey,
      }
    );

    const token = auth.data.token;

    const order = await axios.post(
      "https://accept.paymob.com/api/ecommerce/orders",
      {
        auth_token: token,
        delivery_needed: false,
        amount_cents: amount * 100,
        currency: "EGP",
        merchant_order_id: user_id,
      }
    );

    const orderId = order.data.id;

    const paymentKey = await axios.post(
      "https://accept.paymob.com/api/acceptance/payment_keys",
      {
        auth_token: token,
        amount_cents: amount * 100,
        order_id: orderId,
        billing_data: {
          first_name: "User",
          last_name: "Orion",
          email: "user@orion.ai",
          phone_number: phone || "000",
          country: "EG",
        },
        integration_id: this.integrationId,
      }
    );

    return {
      id: orderId,
      url: `https://accept.paymob.com/api/acceptance/iframes/YOUR_IFRAME_ID?payment_token=${paymentKey.data.token}`,
    };
  }
}
