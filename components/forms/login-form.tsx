"use client";

import { AlertCircle, LogIn } from "lucide-react";
import { useActionState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginWithPassword, type AuthActionState } from "@/server/actions/auth";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginWithPassword,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.error ? (
        <Alert className="border-danger-bg bg-danger-bg text-danger">
          <AlertCircle className="size-4" aria-hidden="true" />
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      ) : null}
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" placeholder="admin@email.com" type="email" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" />
      </div>
      <Button className="w-full" disabled={pending} type="submit">
        <LogIn className="size-4" aria-hidden="true" />
        {pending ? "Memproses..." : "Masuk"}
      </Button>
    </form>
  );
}
