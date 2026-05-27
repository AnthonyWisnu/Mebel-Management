import { z } from "zod";

export const idSchema = z.uuid("ID tidak valid.");

export const requiredTextSchema = z
  .string()
  .trim()
  .min(1, "Field ini wajib diisi.");

export const optionalTextSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => value || undefined);

export const dateStringSchema = z
  .string()
  .trim()
  .min(1, "Tanggal wajib diisi.");

export const nonNegativeNumberSchema = z.coerce
  .number()
  .min(0, "Nilai tidak boleh negatif.");

export const positiveNumberSchema = z.coerce
  .number()
  .positive("Nilai harus lebih dari 0.");
