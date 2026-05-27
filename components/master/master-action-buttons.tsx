import { Button } from "@/components/ui/button";

type MasterActionButtonsProps = {
  deleteAction: (formData: FormData) => Promise<void>;
  id: string;
  isActive: boolean;
  toggleAction: (formData: FormData) => Promise<void>;
};

export function MasterActionButtons({
  deleteAction,
  id,
  isActive,
  toggleAction,
}: MasterActionButtonsProps) {
  return (
    <div className="flex justify-end gap-2">
      <form action={toggleAction}>
        <input name="id" type="hidden" value={id} />
        <input name="is_active" type="hidden" value={String(isActive)} />
        <Button size="sm" type="submit" variant="outline">
          {isActive ? "Nonaktifkan" : "Aktifkan"}
        </Button>
      </form>
      <form action={deleteAction}>
        <input name="id" type="hidden" value={id} />
        <Button size="sm" type="submit" variant="destructive">
          Hapus
        </Button>
      </form>
    </div>
  );
}
