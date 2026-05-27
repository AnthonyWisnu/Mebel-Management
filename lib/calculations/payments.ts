import type { PaymentStatus } from "@/types/status";

export type PaymentCalculationItem = {
  amount: number;
};

export function calculatePaymentSummary(
  totalSales: number,
  payments: PaymentCalculationItem[]
) {
  const totalPaid = payments.reduce((sum, payment) => sum + Number(payment.amount), 0);

  return {
    paymentCount: payments.length,
    remainingReceivable: totalSales - totalPaid,
    totalPaid,
  };
}

export function getPaymentStatus(
  totalSales: number,
  payments: PaymentCalculationItem[]
): PaymentStatus {
  const { paymentCount, totalPaid } = calculatePaymentSummary(totalSales, payments);

  if (totalPaid === 0) return "Belum Bayar";
  if (totalPaid > totalSales) return "Lebih Bayar";
  if (totalPaid === totalSales) return "Lunas";
  if (paymentCount === 1) return "DP";

  return "Cicilan";
}
