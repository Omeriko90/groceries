import { z } from "zod";

export const itemInputSchema = z.object({
  name: z.string().trim().min(1),
  quantity: z.number().positive().nullable(),
  unit: z.enum(["COUNT", "KG"]),
});

export const itemPatchSchema = itemInputSchema
  .partial()
  .extend({ completed: z.boolean().optional() });
