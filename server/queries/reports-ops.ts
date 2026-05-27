import { calculatePurchaseItemTotal } from "@/lib/calculations/purchases";
import { formatReportDate } from "@/lib/export/report-formatters";
import type { ReportFilter } from "@/lib/reports/filter";
import { createClient } from "@/lib/supabase/server";
import { getSalesPaymentSummaries } from "./payments";

export async function getPurchaseReportRows(filter: ReportFilter) {
  const supabase = await createClient();
  const [{ data: purchases }, { data: items }, { data: suppliers }, { data: categories }] =
    await Promise.all([
      supabase
        .from("purchases")
        .select("*")
        .gte("purchase_date", filter.startDate)
        .lte("purchase_date", filter.endDate)
        .order("purchase_date", { ascending: false }),
      supabase.from("purchase_items").select("*"),
      supabase.from("suppliers").select("id, name"),
      supabase.from("purchase_categories").select("id, name"),
    ]);
  const supplierMap = new Map((suppliers ?? []).map((row) => [row.id, row.name]));
  const categoryMap = new Map((categories ?? []).map((row) => [row.id, row.name]));
  const purchaseMap = new Map((purchases ?? []).map((purchase) => [purchase.id, purchase]));

  return (items ?? []).filter((item) => purchaseMap.has(item.purchase_id)).map((item) => {
    const purchase = purchaseMap.get(item.purchase_id);

    return {
      catatan: item.notes ?? purchase?.notes ?? "",
      harga_satuan: Number(item.unit_price),
      item: item.item_name,
      kategori: categoryMap.get(item.category_id) ?? "-",
      metode_bayar: purchase?.payment_method ?? "-",
      no_pembelian: purchase?.purchase_number ?? "-",
      qty: Number(item.qty),
      supplier: purchase?.supplier_id ? supplierMap.get(purchase.supplier_id) ?? "-" : "-",
      tanggal: formatReportDate(purchase?.purchase_date),
      total: calculatePurchaseItemTotal(item.qty, item.unit_price),
    };
  });
}

export async function getReceivableReportRows(filter: ReportFilter) {
  const rows = await getSalesPaymentSummaries(filter);

  return rows.map((row) => ({
    customer: row.customer_name,
    no_pesanan: row.order_number,
    sisa_piutang: row.remainingReceivable,
    status_pembayaran: row.payment_status,
    tanggal: formatReportDate(row.sale_date),
    total_dibayar: row.totalPaid,
    total_pesanan: row.totalSales,
  }));
}
