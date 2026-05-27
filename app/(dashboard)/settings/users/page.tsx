import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { CreateUserForm } from "@/components/settings/create-user-form";
import { UsersTable } from "@/components/settings/users-table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { can } from "@/lib/permissions/permissions";
import { isAdminClientConfigured } from "@/lib/supabase/admin";
import { requireProfile } from "@/lib/supabase/auth";
import { getUserSettingsRows } from "@/server/queries/users";

export default async function UserSettingsPage() {
  const profile = await requireProfile();

  if (!can(profile.role, "manage_users")) {
    notFound();
  }

  const rows = await getUserSettingsRows();
  const authAdminEnabled = isAdminClientConfigured();

  return (
    <main className="flex-1 px-4 py-6 lg:px-6">
      <PageHeader
        description="Kelola role user dan batasi akses modul berdasarkan tanggung jawab."
        title="Pengaturan User"
      />
      {!authAdminEnabled ? (
        <Alert className="mb-6" variant="warning">
          <AlertTitle>Konfigurasi Supabase Auth belum lengkap</AlertTitle>
          <AlertDescription>
            Isi SUPABASE_SERVICE_ROLE_KEY di .env.local lalu restart dev server
            untuk mengaktifkan tambah, edit, dan hapus user.
          </AlertDescription>
        </Alert>
      ) : null}
      <CreateUserForm disabled={!authAdminEnabled} />
      <UsersTable
        authAdminEnabled={authAdminEnabled}
        currentUserId={profile.id}
        rows={rows}
      />
    </main>
  );
}
