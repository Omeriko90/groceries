import { z } from "zod";

export const itemInputSchema = z.object({
  name: z.string().trim().min(1),
  quantity: z.number().positive().nullable(),
  unit: z.enum(["COUNT", "KG"]),
  onList: z.boolean().optional(),
});

export const itemPatchSchema = itemInputSchema
  .partial()
  .extend({ completed: z.boolean().optional() });

export const bulkListSchema = z.object({
  ids: z.array(z.string()).min(1),
  onList: z.boolean(),
});
