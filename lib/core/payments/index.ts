import { PaymobProvider } from "./paymobProvider";

export function getPaymentProvider() {
  return new PaymobProvider();
}
