import { USER_ROLE_LABELS, USER_ROLES } from "@/lib/constants/roles";
import type { UserRole } from "@/types/app";
import { updateUserProfile } from "@/server/actions/users";
import { RoleSubmitButton } from "./role-submit-button";

type UserRoleFormProps = {
  currentUserId: string;
  disabled?: boolean;
  email: string | null;
  fullName: string | null;
  role: UserRole;
  userId: string;
};

export function UserRoleForm(props: UserRoleFormProps) {
  const { currentUserId, disabled = false, email, fullName, role, userId } = props;
  const isSelf = currentUserId === userId;

  return (
    <form action={updateUserProfile} className="grid gap-2 xl:grid-cols-[1fr_1fr_auto_auto]">
      <input name="user_id" type="hidden" value={userId} />
      <input
        className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
        defaultValue={fullName ?? ""}
        disabled={disabled}
        name="full_name"
        placeholder="Nama user"
      />
      <input
        className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
        defaultValue={email ?? ""}
        disabled={disabled}
        name="email"
        placeholder="Email"
        type="email"
      />
      <select
        className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        defaultValue={role}
        disabled={disabled}
        name="role"
      >
        <option value={USER_ROLES.admin}>{USER_ROLE_LABELS.admin}</option>
        <option value={USER_ROLES.attendanceStaff}>
          {USER_ROLE_LABELS.attendance_staff}
        </option>
      </select>
      <div className="flex items-center justify-end gap-2">
        <RoleSubmitButton disabled={disabled} />
        {isSelf ? <span className="text-xs text-[--text-muted]">Akun Anda</span> : null}
      </div>
    </form>
  );
}
