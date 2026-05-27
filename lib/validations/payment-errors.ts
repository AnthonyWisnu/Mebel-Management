import type { z } from "zod";

import type { PaymentFieldErrors, PaymentFieldName } from "@/types/payment-form";

const paymentFields = new Set<PaymentFieldName>([
  "amount",
  "payment_date",
  "payment_method",
]);

export function paymentFieldErrorsFromZod(error: z.ZodError): PaymentFieldErrors {
  const fieldErrors: PaymentFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === "string" && paymentFields.has(field as PaymentFieldName)) {
      const key = field as PaymentFieldName;
      fieldErrors[key] ??= issue.message;
    }
  }

  return fieldErrors;
}
