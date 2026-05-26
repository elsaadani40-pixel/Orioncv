export type PaymentMethod =
  | "card"
  | "vodafone_cash"
  | "orange_cash"
  | "fawry";

export interface PaymentProvider {
  createCheckoutSession(input: {
    user_id: string;
    plan: "free" | "pro";
    amount: number;
    method: PaymentMethod;
    phone?: string;
  }): Promise<{
    id: string;
    url: string;
  }>;
}
