export type PayrollCalculationItem = {
  base_salary: number;
  bonus: number;
  deduction: number;
  overtime_amount: number;
};

export function calculatePayrollItemTotal(item: PayrollCalculationItem) {
  return item.base_salary + item.overtime_amount + item.bonus - item.deduction;
}

export function calculatePayrollTotal(items: PayrollCalculationItem[]) {
  return items.reduce((sum, item) => sum + calculatePayrollItemTotal(item), 0);
}
