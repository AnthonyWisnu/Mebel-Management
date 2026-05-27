"use client";

import { Input } from "@/components/ui/input";
import { calculatePayrollItemTotal } from "@/lib/calculations/payroll";
import { formatRupiah } from "@/lib/formatters/currency";
import type { PayrollFormItem } from "./types";

type PayrollItemsEditorProps = {
  items: PayrollFormItem[];
  onChange: (items: PayrollFormItem[]) => void;
};

export function PayrollItemsEditor({ items, onChange }: PayrollItemsEditorProps) {
  function updateItem(index: number, patch: Partial<PayrollFormItem>) {
    onChange(items.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-3 py-3 text-left">Karyawan</th><th className="px-3 py-3">Hadir</th><th className="px-3 py-3">Hari Lembur</th><th className="px-3 py-3">Gaji</th><th className="px-3 py-3">Uang Lembur</th><th className="px-3 py-3">Bonus</th><th className="px-3 py-3">Potongan</th><th className="px-3 py-3 text-right">Total</th></tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr className="border-t border-border" key={item.employee_id}>
              <td className="px-3 py-3 font-medium">{item.employee_name}</td>
              <td className="px-3 py-3 text-center">{item.attendance_count}</td>
              <td className="px-3 py-3 text-center">{item.overtime_days}</td>
              <td className="px-3 py-3"><MoneyInput onChange={(value) => updateItem(index, { base_salary: value })} value={item.base_salary} /></td>
              <td className="px-3 py-3"><MoneyInput onChange={(value) => updateItem(index, { overtime_amount: value })} value={item.overtime_amount} /></td>
              <td className="px-3 py-3"><MoneyInput onChange={(value) => updateItem(index, { bonus: value })} value={item.bonus} /></td>
              <td className="px-3 py-3"><MoneyInput onChange={(value) => updateItem(index, { deduction: value })} value={item.deduction} /></td>
              <td className="px-3 py-3 text-right font-semibold">{formatRupiah(calculatePayrollItemTotal(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MoneyInput({ onChange, value }: { onChange: (value: number) => void; value: number }) {
  return <Input min="0" onChange={(event) => onChange(Number(event.target.value))} type="number" value={value} />;
}
