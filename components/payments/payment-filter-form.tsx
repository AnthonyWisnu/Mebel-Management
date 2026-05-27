import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CustomerOption = {
  id: string;
  name: string;
};

type PaymentFilterFormProps = {
  customers: CustomerOption[];
  defaultCustomerId?: string;
  defaultEndDate?: string;
  defaultStartDate?: string;
};

export function PaymentFilterForm({
  customers,
  defaultCustomerId,
  defaultEndDate,
  defaultStartDate,
}: PaymentFilterFormProps) {
  return (
    <form className="mb-5 rounded-xl border border-border bg-[--surface] p-5" method="get">
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto_auto] md:items-end">
        <div className="space-y-1.5">
          <Label htmlFor="startDate">Dari Tanggal</Label>
          <Input defaultValue={defaultStartDate} id="startDate" name="startDate" type="date" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="endDate">Sampai Tanggal</Label>
          <Input
            defaultValue={defaultEndDate}
            id="endDate"
            min={defaultStartDate}
            name="endDate"
            type="date"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="customerId">Pelanggan</Label>
          <select
            className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
            defaultValue={defaultCustomerId ?? ""}
            id="customerId"
            name="customerId"
          >
            <option value="">Semua pelanggan</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>{customer.name}</option>
            ))}
          </select>
        </div>
        <Button type="submit">Filter</Button>
        <Button asChild type="button" variant="outline">
          <Link href="/payments">Reset</Link>
        </Button>
      </div>
    </form>
  );
}
