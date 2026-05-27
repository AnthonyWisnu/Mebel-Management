"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PAYROLL_STATUSES } from "@/lib/constants/statuses";
import { calculatePayrollTotal } from "@/lib/calculations/payroll";
import { formatRupiah } from "@/lib/formatters/currency";
import { PayrollItemsEditor } from "./payroll-items-editor";
import type { PayrollFormInitialValue, PayrollFormItem } from "./types";

type PayrollFormProps = {
  action: (formData: FormData) => Promise<void>;
  initialValue: PayrollFormInitialValue;
  submitLabel?: string;
};

export function PayrollForm({ action, initialValue, submitLabel = "Simpan Gaji" }: PayrollFormProps) {
  const [items, setItems] = useState<PayrollFormItem[]>(initialValue.items);
  const total = useMemo(() => calculatePayrollTotal(items), [items]);

  return (
    <form action={action} className="space-y-6">
      <input name="items" type="hidden" value={JSON.stringify(items)} />
      <section className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="period_start">Periode Mulai</Label>
          <Input defaultValue={initialValue.period_start} id="period_start" name="period_start" required type="date" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="period_end">Periode Selesai</Label>
          <Input defaultValue={initialValue.period_end} id="period_end" name="period_end" required type="date" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="status">Status</Label>
          <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" defaultValue={initialValue.status} id="status" name="status">
            {PAYROLL_STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <Label htmlFor="notes">Catatan</Label>
          <Textarea defaultValue={initialValue.notes ?? undefined} id="notes" name="notes" />
        </div>
      </section>
      <section className="rounded-xl border border-border bg-[--surface] p-5">
        <PayrollItemsEditor items={items} onChange={setItems} />
        <div className="mt-4 rounded-lg bg-[--surface-muted] p-4 text-sm">
          Total gaji periode: <strong>{formatRupiah(total)}</strong>
        </div>
      </section>
      <Button className="min-w-32" type="submit">{submitLabel}</Button>
    </form>
  );
}
