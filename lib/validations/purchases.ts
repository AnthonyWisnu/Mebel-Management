import { z } from "zod";

import { PAYMENT_METHODS } from "@/lib/constants/payments";
import {
  dateStringSchema,
  idSchema,
  nonNegativeNumberSchema,
  optionalTextSchema,
  positiveNumberSchema,
  requiredTextSchema,
} from "./common";

export const purchaseItemSchema = z.object({
  category_id: idSchema,
  item_name: requiredTextSchema,
  notes: optionalTextSchema,
  qty: positiveNumberSchema,
  unit_price: nonNegativeNumberSchema,
});

export const purchaseSchema = z.object({
  items: z.array(purchaseItemSchema).min(1, "Minimal satu item pembelian."),
  notes: optionalTextSchema,
  payment_method: z.enum(PAYMENT_METHODS),
  purchase_date: dateStringSchema,
  purchase_number: requiredTextSchema,
  receipt_path: optionalTextSchema,
  supplier_id: idSchema.optional(),
});
