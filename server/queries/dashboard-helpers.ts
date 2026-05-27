import { calculatePaymentSummary, getPaymentStatus } from "@/lib/calculations/payments";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import type { OrderStatus } from "@/types/status";

export function getRecentSales(
  sales: {
    customer_id: string;
    id: string;
    order_number: string;
    order_status: OrderStatus;
    sale_date: string;
  }[],
  items: { sale_id: string; qty: number; unit_price: number; total_order_cost: number }[],
  payments: { amount: number; sale_id: string }[],
  customers: { id: string; name: string }[]
) {
  const customerMap = new Map(customers.map((customer) => [customer.id, customer.name]));

  return sales.slice(0, 5).map((sale) => {
    const saleItems = items.filter((item) => item.sale_id === sale.id);
    const salePayments = payments.filter((payment) => payment.sale_id === sale.id);
    const summary = calculateSalesSummary(saleItems);

    return {
      ...sale,
      customer_name: customerMap.get(sale.customer_id) ?? "-",
      payment_status: getPaymentStatus(summary.totalSales, salePayments),
    };
  });
}

export function getReceivableRows(
  sales: { customer_id: string; id: string; order_number: string; sale_date: string }[],
  items: { sale_id: string; qty: number; unit_price: number; total_order_cost: number }[],
  payments: { amount: number; sale_id: string }[],
  customers: { id: string; name: string }[]
) {
  const customerMap = new Map(customers.map((customer) => [customer.id, customer.name]));

  return sales
    .map((sale) => {
      const saleItems = items.filter((item) => item.sale_id === sale.id);
      const salePayments = payments.filter((payment) => payment.sale_id === sale.id);
      const summary = calculateSalesSummary(saleItems);
      const payment = calculatePaymentSummary(summary.totalSales, salePayments);

      return {
        customer_name: customerMap.get(sale.customer_id) ?? "-",
        order_number: sale.order_number,
        payment_status: getPaymentStatus(summary.totalSales, salePayments),
        remainingReceivable: payment.remainingReceivable,
        sale_id: sale.id,
        totalPaid: payment.totalPaid,
        totalSales: summary.totalSales,
      };
    })
    .filter((row) => row.remainingReceivable > 0)
    .sort((a, b) => b.remainingReceivable - a.remainingReceivable);
}

export function getPaidPayrollTotal(
  payrolls: { id: string; paid_at: string | null }[],
  items: { payroll_id: string; total_salary: number }[],
  monthStart: string,
  monthEnd: string
) {
  const ids = new Set(
    payrolls
      .filter((row) => {
        const paidDate = row.paid_at?.slice(0, 10);

        return paidDate ? paidDate >= monthStart && paidDate <= monthEnd : false;
      })
      .map((row) => row.id)
  );

  return sumPayrollItems(items.filter((item) => ids.has(item.payroll_id)));
}

export function getWeeklyPayrollTotal(
  payrolls: { id: string; period_end: string; period_start: string }[],
  items: { payroll_id: string; total_salary: number }[],
  weekStart: string,
  weekEnd: string
) {
  const ids = new Set(
    payrolls
      .filter((row) => row.period_start === weekStart && row.period_end === weekEnd)
      .map((row) => row.id)
  );

  return sumPayrollItems(items.filter((item) => ids.has(item.payroll_id)));
}

function sumPayrollItems(items: { total_salary: number }[]) {
  return items.reduce((sum, item) => sum + Number(item.total_salary), 0);
}
