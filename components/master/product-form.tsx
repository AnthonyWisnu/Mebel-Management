import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ProductFormProps = {
  action: (formData: FormData) => Promise<void>;
};

export function ProductForm({ action }: ProductFormProps) {
  return (
    <form action={action} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="name">Nama Produk</Label>
        <Input id="name" name="name" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="default_unit_price">Harga Default</Label>
        <Input id="default_unit_price" min="0" name="default_unit_price" type="number" />
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea id="description" name="description" />
      </div>
      <Button className="md:col-span-2" type="submit">Simpan Produk</Button>
    </form>
  );
}
