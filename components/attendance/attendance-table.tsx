import { CalendarCheck } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { AttendanceTableRow } from "./types";

type AttendanceTableProps = {
  deleteAction?: (formData: FormData) => Promise<void>;
  editBasePath?: string;
  rows: AttendanceTableRow[];
};

export function AttendanceTable({ deleteAction, editBasePath, rows }: AttendanceTableProps) {
  if (rows.length === 0) {
    return <EmptyState icon={CalendarCheck} title="Belum ada absensi" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">Karyawan</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Catatan</th>{deleteAction ? <th className="px-4 py-3 text-right">Aksi</th> : null}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5"><DateCell value={row.attendance_date} /></td>
              <td className="px-4 py-3.5 font-medium">{row.employee_name}</td>
              <td className="px-4 py-3.5"><StatusBadge status={row.status} /></td>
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
