import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { Button } from "../../ui/button/Button";
import { SegmentedField } from "../../ui/form/SegmentedField";
import { TextField } from "../../ui/form/TextField";
import {
  itemFormSchema,
  type ItemFormInput,
  type ItemFormValues,
} from "../itemFormSchema";
import { Unit } from "../types";

type ItemFormProps = {
  defaultValues?: Partial<ItemFormInput>;
  submitLabel: string;
  onSubmit: (values: ItemFormValues) => void;
  onCancel?: () => void;
  isPending?: boolean;
  resetOnSubmit?: boolean;
};

export function ItemForm({
  defaultValues,
  submitLabel,
  onSubmit,
  onCancel,
  isPending,
  resetOnSubmit,
}: ItemFormProps) {
  const methods = useForm<ItemFormInput, unknown, ItemFormValues>({
    resolver: zodResolver(itemFormSchema),
    mode: "onBlur",
    defaultValues: { name: "", quantity: null, unit: Unit.Count, ...defaultValues },
  });

  const handleSubmit = (values: ItemFormValues) => {
    onSubmit(values);
    if (resetOnSubmit) {
      methods.reset({ name: "", quantity: null, unit: values.unit });
      methods.setFocus("name");
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(handleSubmit)}
        className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3"
      >
        <TextField name="name" placeholder="Item name" dir="auto" wrapperClassName="flex-1" />
        <div className="flex items-start gap-2">
          <TextField
            name="quantity"
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            placeholder="Qty"
            wrapperClassName="w-20"
          />
          <SegmentedField
            name="unit"
            options={[
              { label: "pcs", value: Unit.Count },
              { label: "kg", value: Unit.Kg },
            ]}
            className="w-32"
          />
          <div className="ms-auto flex gap-2">
            {onCancel && (
              <Button variant="ghost" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isPending}>
              {submitLabel}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
