import { TRANSACTION_FILES_BUCKET } from "@/lib/constants/files";
import { getFileExtension } from "@/lib/storage/files";
import { createClient } from "@/lib/supabase/server";

export async function uploadTransactionFile(file: File, pathWithoutExtension: string) {
  const supabase = await createClient();
  const path = `${pathWithoutExtension}.${getFileExtension(file)}`;
  const { error } = await supabase.storage
    .from(TRANSACTION_FILES_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });

  if (error) throw error;

  return path;
}

export async function createTransactionFileUrl(path: string | null) {
  if (!path) return null;

  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from(TRANSACTION_FILES_BUCKET)
    .createSignedUrl(path, 60 * 10);

  if (error) return null;

  return data.signedUrl;
}
