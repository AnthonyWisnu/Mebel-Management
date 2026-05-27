export type SalesCalculationItem = {
  qty: number;
  total_order_cost: number;
  unit_price: number;
};

export function calculateSalesItemTotal(qty: number, unitPrice: number) {
  return qty * unitPrice;
}

export function calculateSalesItemProfit(totalPrice: number, totalOrderCost: number) {
  return totalPrice - totalOrderCost;
}

export function calculateSalesSummary(items: SalesCalculationItem[]) {
  return items.reduce(
    (summary, item) => {
      const total = calculateSalesItemTotal(item.qty, item.unit_price);

      return {
        profit: summary.profit + calculateSalesItemProfit(total, item.total_order_cost),
        totalOrderCost: summary.totalOrderCost + item.total_order_cost,
        totalSales: summary.totalSales + total,
      };
    },
    { profit: 0, totalOrderCost: 0, totalSales: 0 }
  );
}
