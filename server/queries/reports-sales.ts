import { calculatePaymentSummary, getPaymentStatus } from "@/lib/calculations/payments";
import { calculateSalesItemProfit, calculateSalesItemTotal } from "@/lib/calculations/sales";
import { formatReportDate } from "@/lib/export/report-formatters";
import type { ReportFilter } from "@/lib/reports/filter";
import { createClient } from "@/lib/supabase/server";

export async function getSalesReportRows(filter: ReportFilter) {
  const supabase = await createClient();
  const [{ data: sales }, { data: items }, { data: payments }, { data: customers }] =
    await Promise.all([
      supabase
        .from("sales")
        .select("*")
        .gte("sale_date", filter.startDate)
        .lte("sale_date", filter.endDate)
        .order("sale_date", { ascending: false }),
      supabase.from("sales_items").select("*"),
      supabase.from("sales_payments").select("*"),
      supabase.from("customers").select("id, name"),
    ]);
  const customerMap = new Map((customers ?? []).map((row) => [row.id, row.name]));
  const saleMap = new Map((sales ?? []).map((sale) => [sale.id, sale]));

  return (items ?? []).filter((item) => saleMap.has(item.sale_id)).map((item) => {
    const sale = saleMap.get(item.sale_id);
    const saleItems = (items ?? []).filter((row) => row.sale_id === item.sale_id);
    const saleTotal = saleItems.reduce(
      (sum, row) => sum + calculateSalesItemTotal(row.qty, row.unit_price),
      0
    );
    const salePayments = (payments ?? []).filter((row) => row.sale_id === item.sale_id);
    const payment = calculatePaymentSummary(saleTotal, salePayments);
    const lineTotal = calculateSalesItemTotal(item.qty, item.unit_price);

    return {
      biaya_pesanan: Number(item.total_order_cost),
      customer: sale ? customerMap.get(sale.customer_id) ?? "-" : "-",
      deskripsi: item.custom_description ?? "",
      harga_satuan: Number(item.unit_price),
      laba_bersih: calculateSalesItemProfit(lineTotal, Number(item.total_order_cost)),
      no_pesanan: sale?.order_number ?? "-",
      produk: item.product_name,
      qty: Number(item.qty),
      sisa_piutang: payment.remainingReceivable,
      status_pembayaran: getPaymentStatus(saleTotal, salePayments),
      status_pesanan: sale?.order_status ?? "-",
      tanggal: formatReportDate(sale?.sale_date),
      total_dibayar: payment.totalPaid,
      total_jual: lineTotal,
    };
  });
}
