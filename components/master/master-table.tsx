import { PackageOpen } from "lucide-react";
import type { ReactNode } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";

type Column<Row> = {
  header: string;
  render: (row: Row) => ReactNode;
};

type MasterTableProps<Row extends { id: string; is_active: boolean }> = {
  actions?: (row: Row) => ReactNode;
  columns: Column<Row>[];
  rows: Row[];
};

export function MasterTable<Row extends { id: string; is_active: boolean }>({
  actions,
  columns,
  rows,
}: MasterTableProps<Row>) {
  if (rows.length === 0) {
    return <EmptyState icon={PackageOpen} title="Belum ada data" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr>
            {columns.map((column) => (
              <th className="px-4 py-3 text-left" key={column.header}>{column.header}</th>
            ))}
            {actions ? <th className="px-4 py-3 text-right">Aksi</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white hover:bg-[--surface-muted]/50" key={row.id}>
              {columns.map((column) => <td className="px-4 py-3.5" key={column.header}>{column.render(row)}</td>)}
              {actions ? <td className="px-4 py-3.5">{actions(row)}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}

export function ActiveBadge({ isActive }: { isActive: boolean }) {
  return <StatusBadge status={isActive ? "Aktif" : "Nonaktif"} />;
}
