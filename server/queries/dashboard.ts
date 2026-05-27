import { endOfMonth, format, startOfMonth } from "date-fns";

import { calculateCashDifference, calculateMargin } from "@/lib/calculations/dashboard";
import { calculatePurchaseTotal } from "@/lib/calculations/purchases";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import { getWeekRange } from "@/lib/calculations/date-range";
import { createClient } from "@/lib/supabase/server";
import {
  getPaidPayrollTotal,
  getReceivableRows,
  getRecentSales,
  getWeeklyPayrollTotal,
} from "./dashboard-helpers";

function dateInput(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export async function getDashboardData() {
  const supabase = await createClient();
  const now = new Date();
  const monthStart = dateInput(startOfMonth(now));
  const monthEnd = dateInput(endOfMonth(now));
  const week = getWeekRange(now);
  const weekStart = dateInput(week.start);
  const weekEnd = dateInput(week.end);
  const [
    { data: sales, error: salesError },
    { data: saleItems, error: saleItemsError },
    { data: payments, error: paymentsError },
    { data: customers, error: customersError },
    { data: purchases, error: purchasesError },
    { data: purchaseItems, error: purchaseItemsError },
    { data: payrolls, error: payrollsError },
    { data: payrollItems, error: payrollItemsError },
  ] = await Promise.all([
    supabase.from("sales").select("*").order("sale_date", { ascending: false }),
    supabase.from("sales_items").select("*"),
    supabase.from("sales_payments").select("*"),
    supabase.from("customers").select("id, name"),
    supabase.from("purchases").select("*"),
    supabase.from("purchase_items").select("*"),
    supabase.from("weekly_payrolls").select("*"),
    supabase.from("weekly_payroll_items").select("*"),
  ]);

  for (const error of [
    salesError,
    saleItemsError,
    paymentsError,
    customersError,
    purchasesError,
    purchaseItemsError,
    payrollsError,
    payrollItemsError,
  ]) {
    if (error) throw error;
  }

  const salesMonth = (sales ?? []).filter((sale) => sale.sale_date >= monthStart && sale.sale_date <= monthEnd);
  const salesMonthIds = new Set(salesMonth.map((sale) => sale.id));
  const salesSummary = calculateSalesSummary((saleItems ?? []).filter((item) => salesMonthIds.has(item.sale_id)));
  const allReceivables = getReceivableRows(sales ?? [], saleItems ?? [], payments ?? [], customers ?? []);
  const purchasesMonth = (purchases ?? []).filter((row) => row.purchase_date >= monthStart && row.purchase_date <= monthEnd);
  const purchaseMonthIds = new Set(purchasesMonth.map((purchase) => purchase.id));
  const purchaseMonthTotal = calculatePurchaseTotal((purchaseItems ?? []).filter((item) => purchaseMonthIds.has(item.purchase_id)));
  const paymentsMonthTotal = (payments ?? [])
    .filter((payment) => payment.payment_date >= monthStart && payment.payment_date <= monthEnd)
    .reduce((sum, payment) => sum + Number(payment.amount), 0);
  const paidPayrollMonthTotal = getPaidPayrollTotal(payrolls ?? [], payrollItems ?? [], monthStart, monthEnd);
  const weeklyPayrollTotal = getWeeklyPayrollTotal(payrolls ?? [], payrollItems ?? [], weekStart, weekEnd);
  const cashOut = purchaseMonthTotal + paidPayrollMonthTotal;

  return {
    cash: {
      cashDifference: calculateCashDifference(paymentsMonthTotal, cashOut),
      cashIn: paymentsMonthTotal,
      cashOut,
      customerPayments: paymentsMonthTotal,
      paidPayroll: paidPayrollMonthTotal,
      purchases: purchaseMonthTotal,
      weeklyPayroll: weeklyPayrollTotal,
    },
    profit: {
      margin: calculateMargin(salesSummary.profit, salesSummary.totalSales),
      orderCount: salesMonth.length,
      pendingReceivableCount: allReceivables.length,
      totalOrderCost: salesSummary.totalOrderCost,
      totalProfit: salesSummary.profit,
      totalReceivable: allReceivables.reduce((sum, row) => sum + row.remainingReceivable, 0),
      totalSales: salesSummary.totalSales,
    },
    recentReceivables: allReceivables.slice(0, 5),
    recentSales: getRecentSales(sales ?? [], saleItems ?? [], payments ?? [], customers ?? []),
  };
}
