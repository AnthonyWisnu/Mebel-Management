import { z } from "zod";

import {
  nonNegativeNumberSchema,
  optionalTextSchema,
  requiredTextSchema,
} from "./common";

export const productSchema = z.object({
  default_unit_price: nonNegativeNumberSchema,
  description: optionalTextSchema,
  is_active: z.boolean().default(true),
  name: requiredTextSchema,
});

export const contactMasterSchema = z.object({
  address: optionalTextSchema,
  is_active: z.boolean().default(true),
  name: requiredTextSchema,
  notes: optionalTextSchema,
  phone: optionalTextSchema,
});

export const employeeSchema = contactMasterSchema
  .omit({ name: true })
  .extend({ full_name: requiredTextSchema });

export const purchaseCategorySchema = z.object({
  is_active: z.boolean().default(true),
  name: requiredTextSchema,
});
