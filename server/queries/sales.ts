import { calculatePaymentSummary, getPaymentStatus } from "@/lib/calculations/payments";
import { calculateMargin } from "@/lib/calculations/dashboard";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import { createClient } from "@/lib/supabase/server";
import { createTransactionFileUrl } from "@/server/storage/transaction-files";

export async function getSalesList() {
  const supabase = await createClient();
  const [
    { data: sales, error },
    { data: customers, error: customersError },
    { data: items, error: itemsError },
    { data: payments, error: paymentsError },
  ] = await Promise.all([
    supabase.from("sales").select("*").order("sale_date", { ascending: false }),
    supabase.from("customers").select("id, name"),
    supabase.from("sales_items").select("sale_id, qty, unit_price, total_order_cost"),
    supabase.from("sales_payments").select("sale_id, amount"),
  ]);

  if (error) throw error;
  if (customersError) throw customersError;
  if (itemsError) throw itemsError;
  if (paymentsError) throw paymentsError;

  const customerMap = new Map((customers ?? []).map((row) => [row.id, row.name]));

  return (sales ?? []).map((sale) => {
    const saleItems = (items ?? []).filter((item) => item.sale_id === sale.id);
    const salePayments = (payments ?? []).filter((payment) => payment.sale_id === sale.id);
    const salesSummary = calculateSalesSummary(saleItems);

    return {
      ...sale,
      customer_name: customerMap.get(sale.customer_id) ?? "-",
      payment_status: getPaymentStatus(salesSummary.totalSales, salePayments),
    };
  });
}

export async function getSalesFormOptions() {
  const supabase = await createClient();
  const [{ data: customers }, { data: products }] = await Promise.all([
    supabase.from("customers").select("id, name").eq("is_active", true).order("name"),
    supabase
      .from("products")
      .select("id, name, default_unit_price")
      .eq("is_active", true)
      .order("name"),
  ]);

  return { customers: customers ?? [], products: products ?? [] };
}

export async function getSaleDetail(id: string) {
  const supabase = await createClient();
  const [{ data: sale }, { data: items }, { data: payments }] = await Promise.all([
    supabase.from("sales").select("*").eq("id", id).single(),
    supabase.from("sales_items").select("*").eq("sale_id", id).order("created_at"),
    supabase.from("sales_payments").select("*").eq("sale_id", id).order("payment_date"),
  ]);

  if (!sale) return null;

  const salesSummary = calculateSalesSummary(items ?? []);
  const paymentRows = await Promise.all(
    (payments ?? []).map(async (payment) => ({
      ...payment,
      proof_url: await createTransactionFileUrl(payment.proof_path),
    }))
  );

  return {
    items: items ?? [],
    margin: calculateMargin(salesSummary.profit, salesSummary.totalSales),
    paymentSummary: calculatePaymentSummary(salesSummary.totalSales, payments ?? []),
    paymentStatus: getPaymentStatus(salesSummary.totalSales, payments ?? []),
    payments: paymentRows,
    receiptUrl: await createTransactionFileUrl(sale.receipt_path),
    sale,
    salesSummary,
  };
}
