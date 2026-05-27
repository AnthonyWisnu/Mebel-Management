import { CurrencyCell } from "@/components/tables/currency-cell";

type PayrollDetailItem = {
  attendance_count: number;
  base_salary: number;
  bonus: number;
  deduction: number;
  employee_name: string;
  id: string;
  overtime_amount: number;
  overtime_days: number;
  total_salary: number;
};

export function PayrollItemsTable({ items }: { items: PayrollDetailItem[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[--surface]">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Karyawan</th><th className="px-4 py-3 text-right">Hadir</th><th className="px-4 py-3 text-right">Hari Lembur</th><th className="px-4 py-3 text-right">Gaji</th><th className="px-4 py-3 text-right">Uang Lembur</th><th className="px-4 py-3 text-right">Bonus</th><th className="px-4 py-3 text-right">Potongan</th><th className="px-4 py-3 text-right">Total</th></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="border-t border-border" key={item.id}>
              <td className="px-4 py-3.5 font-medium">{item.employee_name}</td>
              <td className="px-4 py-3.5 text-right">{item.attendance_count}</td>
              <td className="px-4 py-3.5 text-right">{item.overtime_days}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.base_salary)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.overtime_amount)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.bonus)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.deduction)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.total_salary)} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
