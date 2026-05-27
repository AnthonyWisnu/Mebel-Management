"use client";

import { UploadCloud } from "lucide-react";

import { UPLOAD_HELPER_TEXT } from "@/lib/constants/files";

type UploadFileFieldProps = {
  accept?: string;
  id: string;
  label?: string;
  name?: string;
};

export function UploadFileField({
  accept = "image/jpeg,image/jpg,image/png,application/pdf",
  id,
  label = "Klik atau seret foto ke sini",
  name,
}: UploadFileFieldProps) {
  return (
    <label
      className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-6 text-center"
      htmlFor={id}
    >
      <UploadCloud className="mb-3 size-8 text-[--text-muted]" aria-hidden="true" />
      <span className="text-sm font-medium text-[--text-primary]">{label}</span>
      <span className="mt-1 text-xs text-[--text-muted]">{UPLOAD_HELPER_TEXT}</span>
      <input accept={accept} className="sr-only" id={id} name={name ?? id} type="file" />
    </label>
  );
}
