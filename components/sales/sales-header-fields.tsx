"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ORDER_STATUSES } from "@/lib/constants/statuses";
import type { SalesCustomerOption, SalesFormInitialValue } from "./types";

type SalesHeaderFieldsProps = {
  customers: SalesCustomerOption[];
  defaultOrderNumber?: string;
  defaultSaleDate?: string;
  initialValue?: SalesFormInitialValue;
};

export function SalesHeaderFields({
  customers,
  defaultOrderNumber,
  defaultSaleDate,
  initialValue,
}: SalesHeaderFieldsProps) {
  return (
    <section className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="order_number">No Pesanan</Label>
        <Input
          defaultValue={initialValue?.order_number ?? defaultOrderNumber}
          id="order_number"
          name="order_number"
          readOnly
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="sale_date">Tanggal</Label>
        <Input
          defaultValue={initialValue?.sale_date ?? defaultSaleDate}
          id="sale_date"
          name="sale_date"
          required
          type="date"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="customer_id">Pelanggan</Label>
        <select
          className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
          defaultValue={initialValue?.customer_id}
          id="customer_id"
          name="customer_id"
          required
        >
          <option value="">Pilih pelanggan</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>{customer.name}</option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="order_status">Status Pesanan</Label>
        <select
          className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
          defaultValue={initialValue?.order_status ?? "Diproses"}
          id="order_status"
          name="order_status"
        >
          {ORDER_STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="notes">Catatan</Label>
        <Textarea defaultValue={initialValue?.notes ?? undefined} id="notes" name="notes" />
      </div>
    </section>
  );
}
