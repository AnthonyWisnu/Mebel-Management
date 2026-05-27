import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_ROLE_LABELS, USER_ROLES } from "@/lib/constants/roles";
import { createUser } from "@/server/actions/users";

export function CreateUserForm({ disabled = false }: { disabled?: boolean }) {
  return (
    <form action={createUser} className="mb-6 rounded-xl border border-border bg-[--surface] p-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Field disabled={disabled} id="full_name" label="Nama User" placeholder="Nama lengkap" />
        <Field disabled={disabled} id="email" label="Email" placeholder="email@domain.com" type="email" />
        <Field disabled={disabled} id="password" label="Password Awal" minLength={6} type="password" />
        <div className="space-y-1.5">
          <Label htmlFor="role">Role</Label>
          <select
            className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
            defaultValue={USER_ROLES.attendanceStaff}
            disabled={disabled}
            id="role"
            name="role"
          >
            <option value={USER_ROLES.admin}>{USER_ROLE_LABELS.admin}</option>
            <option value={USER_ROLES.attendanceStaff}>
              {USER_ROLE_LABELS.attendance_staff}
            </option>
          </select>
        </div>
      </div>
      <Button className="mt-4" disabled={disabled} type="submit">
        <UserPlus className="size-4" aria-hidden="true" />
        Tambah User
      </Button>
    </form>
  );
}

function Field(props: {
  disabled?: boolean;
  id: string;
  label: string;
  minLength?: number;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={props.id}>{props.label}</Label>
      <Input
        disabled={props.disabled}
        id={props.id}
        minLength={props.minLength}
        name={props.id}
        placeholder={props.placeholder}
        required
        type={props.type ?? "text"}
      />
    </div>
  );
}
