import { z } from "zod";
import { Unit } from "./types";

export const itemFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  quantity: z.preprocess(
    (value) =>
      value === "" || value === null || value === undefined || Number.isNaN(value)
        ? null
        : value,
    z.coerce.number().positive("Must be positive").nullable()
  ),
  unit: z.enum([Unit.Count, Unit.Kg]),
});

export type ItemFormInput = z.input<typeof itemFormSchema>;
export type ItemFormValues = z.output<typeof itemFormSchema>;
