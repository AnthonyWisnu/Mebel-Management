import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SimpleNameFormProps = {
  action: (formData: FormData) => Promise<void>;
  label: string;
};

export function SimpleNameForm({ action, label }: SimpleNameFormProps) {
  return (
    <form action={action} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-[1fr_auto] md:items-end">
      <div className="space-y-1.5">
        <Label htmlFor="name">{label}</Label>
        <Input id="name" name="name" required />
      </div>
      <Button type="submit">Simpan</Button>
    </form>
  );
}
