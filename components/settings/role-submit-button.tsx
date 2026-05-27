"use client";

import { Save } from "lucide-react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function RoleSubmitButton({ disabled = false }: { disabled?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled || pending} size="sm" type="submit" variant="outline">
      <Save className="size-4" aria-hidden="true" />
      {pending ? "Menyimpan" : "Simpan"}
    </Button>
  );
}
