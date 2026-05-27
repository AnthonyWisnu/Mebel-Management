import type { PaymentMethod } from "@/types/status";
import type { SalesFormItem } from "./types";

export type SalesFormValues = {
  initial_payment_amount: number;
  initial_payment_method: PaymentMethod;
  items: SalesFormItem[];
};

export const emptySalesItem: SalesFormItem = {
  custom_description: "",
  product_id: "",
  product_name: "",
  qty: 1,
  total_order_cost: 0,
  unit_price: 0,
};

export const emptySalesItems: SalesFormItem[] = [];

export function serializeSalesItems(items: SalesFormItem[]) {
  return JSON.stringify(items.map((item) => {
    const payload = { ...item };
    delete payload.client_key;
    return payload;
  }));
}
