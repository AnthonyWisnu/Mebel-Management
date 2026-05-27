import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type MasterFilterFormProps = {
  q?: string;
  status?: string;
};

export function MasterFilterForm({ q, status = "all" }: MasterFilterFormProps) {
  return (
    <form className="mb-4 flex flex-wrap items-center gap-3">
      <div className="relative min-w-60 flex-1 sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[--text-muted]" />
        <Input className="pl-9" defaultValue={q} name="q" placeholder="Cari data..." />
      </div>
      <select
        className="h-10 rounded-lg border border-input bg-white px-3 text-sm"
        defaultValue={status}
        name="status"
      >
        <option value="all">Semua status</option>
        <option value="active">Aktif</option>
        <option value="inactive">Nonaktif</option>
      </select>
      <Button type="submit" variant="outline">Filter</Button>
    </form>
  );
}
