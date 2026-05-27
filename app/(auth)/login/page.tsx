import { redirect } from "next/navigation";

import { LoginForm } from "@/components/forms/login-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getCurrentProfile } from "@/lib/supabase/auth";

type LoginPageProps = {
  searchParams: Promise<{ reason?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const query = await searchParams;
  const profile = await getCurrentProfile();
  const idleReason = Array.isArray(query.reason)
    ? query.reason.includes("idle")
    : query.reason === "idle";

  if (profile) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-xl border border-border bg-[--surface] p-6 shadow-[var(--shadow-sm)]">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase text-[--text-secondary]">
            Mebel Management
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[--text-primary]">
            Masuk ke dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-[--text-secondary]">
            Gunakan akun yang sudah dibuat di Supabase Auth.
          </p>
        </div>
        {idleReason ? (
          <Alert className="mb-4" variant="warning">
            <AlertDescription>
              Sesi Anda berakhir karena tidak ada aktivitas. Silakan login kembali.
            </AlertDescription>
          </Alert>
        ) : null}
        <LoginForm />
      </section>
    </main>
  );
}
