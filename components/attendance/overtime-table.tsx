import { Timer } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { OvertimeTableRow } from "./types";

type OvertimeTableProps = {
  deleteAction?: (formData: FormData) => Promise<void>;
  editBasePath?: string;
  rows: OvertimeTableRow[];
};

export function OvertimeTable({ deleteAction, editBasePath, rows }: OvertimeTableProps) {
  if (rows.length === 0) {
    return <EmptyState icon={Timer} title="Belum ada lembur" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">Karyawan</th><th className="px-4 py-3 text-right">Durasi</th><th className="px-4 py-3 text-right">Nominal</th><th className="px-4 py-3 text-left">Catatan</th>{deleteAction ? <th className="px-4 py-3 text-right">Aksi</th> : null}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5"><DateCell value={row.overtime_date} /></td>
              <td className="px-4 py-3.5 font-medium">{row.employee_name}</td>
              <td className="px-4 py-3.5 text-right">{Number(row.duration_hours)} jam</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(row.amount)} /></td>
              <td className="px-4 py-3.5">{row.notes ?? "-"}</td>
              {deleteAction ? (
                <td className="px-4 py-3.5">
                  <AdminActions action={deleteAction} editBasePath={editBasePath} id={row.id} />
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}

function AdminActions({ action, editBasePath, id }: {
  action: (formData: FormData) => Promise<void>;
  editBasePath?: string;
  id: string;
}) {
  return (
    <div className="flex justify-end gap-2">
      {editBasePath ? <Button asChild size="sm" variant="outline"><Link href={`${editBasePath}/${id}/edit`}>Edit</Link></Button> : null}
      <form action={action}>
        <input name="id" type="hidden" value={id} />
        <Button size="sm" type="submit" variant="destructive">Hapus</Button>
      </form>
    </div>
  );
}
