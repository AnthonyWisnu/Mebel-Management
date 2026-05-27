import { ShieldCheck, UserCog } from "lucide-react";

import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import { Badge } from "@/components/ui/badge";
import { USER_ROLE_LABELS } from "@/lib/constants/roles";
import type { UserRole } from "@/types/app";
import { DeleteUserForm } from "./delete-user-form";
import { UserRoleForm } from "./user-role-form";

type UserRow = {
  email: string | null;
  full_name: string | null;
  id: string;
  role: UserRole;
};

type UsersTableProps = {
  authAdminEnabled?: boolean;
  currentUserId: string;
  rows: UserRow[];
};

export function UsersTable({ authAdminEnabled = true, currentUserId, rows }: UsersTableProps) {
  return (
    <DataTableWrapper>
      <table className="w-full border-collapse text-sm">
        <thead className="bg-[--surface-muted] text-left text-xs uppercase text-[--text-muted]">
          <tr>
            <th className="px-4 py-3 font-semibold">User</th>
            <th className="px-4 py-3 font-semibold">Role Saat Ini</th>
            <th className="px-4 py-3 text-right font-semibold">Kelola User</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UserCog className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-[--text-primary]">
                      {row.full_name ?? row.email ?? "-"}
                    </p>
                    <p className="text-xs text-[--text-muted]">{row.email ?? "-"}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3.5">
                <Badge className="gap-1.5 rounded-full bg-[--info-bg] text-[--info]">
                  <ShieldCheck className="size-3" aria-hidden="true" />
                  {USER_ROLE_LABELS[row.role]}
                </Badge>
              </td>
              <td className="px-4 py-3.5">
                <UserRoleForm
                  currentUserId={currentUserId}
                  email={row.email}
                  fullName={row.full_name}
                  disabled={!authAdminEnabled}
                  role={row.role}
                  userId={row.id}
                />
                {currentUserId !== row.id ? (
                  <DeleteUserForm
                    disabled={!authAdminEnabled}
                    name={row.full_name ?? row.email ?? "user ini"}
                    userId={row.id}
                  />
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
