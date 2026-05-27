export type PaymentFieldName = "amount" | "payment_date" | "payment_method";

export type PaymentFieldErrors = Partial<Record<PaymentFieldName, string>>;

export type PaymentActionResult = {
  fieldErrors?: PaymentFieldErrors;
  formError?: string;
} | void;
