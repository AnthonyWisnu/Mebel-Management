import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ContactMasterFormProps = {
  action: (formData: FormData) => Promise<void>;
  nameLabel: string;
};

export function ContactMasterForm({ action, nameLabel }: ContactMasterFormProps) {
  return (
    <form action={action} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="name">{nameLabel}</Label>
        <Input id="name" name="name" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Telepon</Label>
        <Input id="phone" name="phone" />
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="address">Alamat</Label>
        <Textarea id="address" name="address" />
      </div>
      <Button className="md:col-span-2" type="submit">Simpan</Button>
    </form>
  );
}
