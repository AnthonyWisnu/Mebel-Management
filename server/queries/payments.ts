import { getPaymentStatus, calculatePaymentSummary } from "@/lib/calculations/payments";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import type { ReportFilter } from "@/lib/reports/filter";
import { createClient } from "@/lib/supabase/server";
import { createTransactionFileUrl } from "@/server/storage/transaction-files";

type PaymentListFilter = {
  customerId?: string;
  endDate?: string;
  startDate?: string;
};

export async function getPaymentsList(filter?: PaymentListFilter) {
  const supabase = await createClient();
  let paymentsQuery = supabase
    .from("sales_payments")
    .select("*")
    .order("payment_date", { ascending: false });
  let salesQuery = supabase.from("sales").select("id, order_number, customer_id");

  if (filter?.startDate) paymentsQuery = paymentsQuery.gte("payment_date", filter.startDate);
  if (filter?.endDate) paymentsQuery = paymentsQuery.lte("payment_date", filter.endDate);
  if (filter?.customerId) salesQuery = salesQuery.eq("customer_id", filter.customerId);

  const [
    { data: payments, error: paymentsError },
    { data: sales, error: salesError },
    { data: customers, error: customersError },
  ] = await Promise.all([
    paymentsQuery,
    salesQuery,
    supabase.from("customers").select("id, name"),
  ]);

  if (paymentsError) throw paymentsError;
  if (salesError) throw salesError;
  if (customersError) throw customersError;
  const saleMap = new Map((sales ?? []).map((sale) => [sale.id, sale]));
  const customerMap = new Map((customers ?? []).map((customer) => [customer.id, customer.name]));

  return Promise.all((payments ?? []).map(async (payment) => {
    const sale = saleMap.get(payment.sale_id);

    if (filter?.customerId && !sale) return null;

    return {
      ...payment,
      customer_name: sale ? customerMap.get(sale.customer_id) ?? "-" : "-",
      order_number: sale?.order_number ?? "-",
      proof_url: await createTransactionFileUrl(payment.proof_path),
    };
  })).then((rows) => rows.filter((row) => row !== null));
}

export async function getPaymentFilterCustomers() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("customers")
    .select("id, name")
    .order("name", { ascending: true });

  if (error) throw error;

  return data ?? [];
}

export async function getReceivablesList() {
  const summaries = await getSalesPaymentSummaries();

  return summaries
    .filter((row) => row.remainingReceivable > 0)
    .sort((a, b) => b.remainingReceivable - a.remainingReceivable);
}

export async function getSalesPaymentSummaries(filter?: ReportFilter) {
  const supabase = await createClient();
  let salesQuery = supabase.from("sales").select("*").order("sale_date", { ascending: false });
  if (filter) {
    salesQuery = salesQuery.gte("sale_date", filter.startDate).lte("sale_date", filter.endDate);
  }

  const [
    { data: sales, error: salesError },
    { data: items, error: itemsError },
    { data: payments, error: paymentsError },
    { data: customers, error: customersError },
  ] =
    await Promise.all([
      salesQuery,
      supabase.from("sales_items").select("*"),
      supabase.from("sales_payments").select("*"),
      supabase.from("customers").select("id, name"),
    ]);

  if (salesError) throw salesError;
  if (itemsError) throw itemsError;
  if (paymentsError) throw paymentsError;
  if (customersError) throw customersError;
  const customerMap = new Map((customers ?? []).map((customer) => [customer.id, customer.name]));

  return (sales ?? []).map((sale) => {
    const saleItems = (items ?? []).filter((item) => item.sale_id === sale.id);
    const salePayments = (payments ?? []).filter((payment) => payment.sale_id === sale.id);
    const salesSummary = calculateSalesSummary(saleItems);
    const paymentSummary = calculatePaymentSummary(salesSummary.totalSales, salePayments);

    return {
      customer_name: customerMap.get(sale.customer_id) ?? "-",
      order_number: sale.order_number,
      payment_status: getPaymentStatus(salesSummary.totalSales, salePayments),
      sale_date: sale.sale_date,
      sale_id: sale.id,
      totalPaid: paymentSummary.totalPaid,
      totalSales: salesSummary.totalSales,
      remainingReceivable: paymentSummary.remainingReceivable,
    };
  });
}
