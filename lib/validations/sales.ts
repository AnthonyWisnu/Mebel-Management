import { z } from "zod";

import { ORDER_STATUSES } from "@/lib/constants/statuses";
import {
  dateStringSchema,
  idSchema,
  nonNegativeNumberSchema,
  optionalTextSchema,
  positiveNumberSchema,
  requiredTextSchema,
} from "./common";

export const salesItemSchema = z.object({
  cost_notes: optionalTextSchema,
  custom_description: optionalTextSchema,
  product_id: z.preprocess((value) => value || undefined, idSchema.optional()),
  product_name: requiredTextSchema,
  qty: positiveNumberSchema,
  total_order_cost: nonNegativeNumberSchema,
  unit_price: nonNegativeNumberSchema,
});

export const saleSchema = z.object({
  customer_id: idSchema,
  items: z.array(salesItemSchema).min(1, "Minimal satu item penjualan."),
  notes: optionalTextSchema,
  order_number: requiredTextSchema,
  order_status: z.enum(ORDER_STATUSES),
  receipt_path: optionalTextSchema,
  sale_date: dateStringSchema,
});
