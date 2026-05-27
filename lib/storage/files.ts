import { ACCEPTED_UPLOAD_TYPES, MAX_UPLOAD_SIZE_BYTES } from "@/lib/constants/files";

export function getFileExtension(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (extension) return extension;
  if (file.type === "application/pdf") return "pdf";
  if (file.type === "image/png") return "png";

  return "jpg";
}

export function getOptionalFile(formData: FormData, name: string) {
  const value = formData.get(name);

  if (!(value instanceof File) || value.size === 0) {
    return null;
  }

  validateUploadFile(value);
  return value;
}

function validateUploadFile(file: File) {
  if (!ACCEPTED_UPLOAD_TYPES.includes(file.type)) {
    throw new Error("Format file tidak didukung.");
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    throw new Error("Ukuran file melebihi 5 MB.");
  }
}
