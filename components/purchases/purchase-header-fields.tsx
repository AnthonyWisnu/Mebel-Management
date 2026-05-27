import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PAYMENT_METHODS } from "@/lib/constants/payments";
import type {
  PurchaseFormInitialValue,
  PurchaseSupplierOption,
} from "./types";

type PurchaseHeaderFieldsProps = {
  defaultPurchaseDate?: string;
  defaultPurchaseNumber?: string;
  initialValue?: PurchaseFormInitialValue;
  suppliers: PurchaseSupplierOption[];
};

export function PurchaseHeaderFields(props: PurchaseHeaderFieldsProps) {
  const { defaultPurchaseDate, defaultPurchaseNumber, initialValue, suppliers } = props;

  return (
    <section className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <Field id="purchase_number" label="No Pembelian" readOnly value={initialValue?.purchase_number ?? defaultPurchaseNumber} />
      <Field id="purchase_date" label="Tanggal" type="date" value={initialValue?.purchase_date ?? defaultPurchaseDate} />
      <SupplierSelect suppliers={suppliers} value={initialValue?.supplier_id ?? ""} />
      <PaymentMethodSelect value={initialValue?.payment_method ?? "Tunai"} />
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="notes">Catatan</Label>
        <Textarea defaultValue={initialValue?.notes ?? undefined} id="notes" name="notes" />
      </div>
    </section>
  );
}

function Field(props: { id: string; label: string; readOnly?: boolean; type?: string; value?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={props.id}>{props.label}</Label>
      <Input defaultValue={props.value} id={props.id} name={props.id} readOnly={props.readOnly} required type={props.type ?? "text"} />
    </div>
  );
}

function SupplierSelect({ suppliers, value }: { suppliers: PurchaseSupplierOption[]; value: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor="supplier_id">Supplier</Label>
      <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" defaultValue={value} id="supplier_id" name="supplier_id">
        <option value="">Tanpa supplier</option>
        {suppliers.map((supplier) => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}
      </select>
    </div>
  );
}

function PaymentMethodSelect({ value }: { value: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor="payment_method">Metode Bayar</Label>
      <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" defaultValue={value} id="payment_method" name="payment_method">
        {PAYMENT_METHODS.map((method) => <option key={method}>{method}</option>)}
      </select>
    </div>
  );
}
