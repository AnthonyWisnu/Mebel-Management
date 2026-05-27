export function calculateMargin(profit: number, totalSales: number) {
  if (totalSales === 0) {
    return 0;
  }

  return (profit / totalSales) * 100;
}

export function calculateCashDifference(cashIn: number, cashOut: number) {
  return cashIn - cashOut;
}
