import type { ItemFormValues } from "../itemFormSchema";
import { ItemForm } from "./ItemForm";

type AddItemFormProps = {
  onAdd: (values: ItemFormValues) => void;
  isPending?: boolean;
};

export function AddItemForm({ onAdd, isPending }: AddItemFormProps) {
  return <ItemForm submitLabel="הוספה" onSubmit={onAdd} isPending={isPending} resetOnSubmit />;
}
