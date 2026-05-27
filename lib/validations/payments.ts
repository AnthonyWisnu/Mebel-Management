import { z } from "zod";

import { PAYMENT_METHODS } from "@/lib/constants/payments";
import { formatRupiah } from "@/lib/formatters/currency";
import type { PaymentMethod } from "@/types/status";
import { dateStringSchema, idSchema, optionalTextSchema } from "./common";

const paymentMethodSchema = z
  .string()
  .trim()
  .min(1, "Pilih metode pembayaran")
  .refine((value) => PAYMENT_METHODS.includes(value as PaymentMethod), {
    message: "Pilih metode pembayaran",
  })
  .transform((value) => value as PaymentMethod);

const paymentAmountSchema = z.coerce
  .number()
  .positive("Nominal harus lebih dari 0");

export const salesPaymentBaseSchema = z.object({
  amount: paymentAmountSchema,
  notes: optionalTextSchema,
  payment_date: dateStringSchema,
  payment_method: paymentMethodSchema,
  proof_path: optionalTextSchema,
  sale_id: idSchema,
});

export function createSalesPaymentSchema(remainingReceivable: number) {
  return salesPaymentBaseSchema.superRefine((payment, ctx) => {
    if (payment.amount > remainingReceivable) {
      ctx.addIssue({
        code: "custom",
        message: `Nominal melebihi sisa piutang sebesar ${formatRupiah(remainingReceivable)}`,
        path: ["amount"],
      });
    }
  });
}

export const salesPaymentSchema = createSalesPaymentSchema(Number.MAX_SAFE_INTEGER);
