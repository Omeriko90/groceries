import { useState } from "react";
import { Button } from "../../ui/button/Button";
import { formatQuantity } from "../formatQuantity";
import type { ItemFormValues } from "../itemFormSchema";
import type { GroceryItem } from "../types";
import { ItemForm } from "./ItemForm";

type EditItemRowProps = {
  item: GroceryItem;
  onSave: (values: ItemFormValues) => void;
  onDelete: () => void;
  isSaving?: boolean;
};

export function EditItemRow({ item, onSave, onDelete, isSaving }: EditItemRowProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (values: ItemFormValues) => {
    onSave(values);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li>
        <ItemForm
          defaultValues={{ name: item.name, quantity: item.quantity, unit: item.unit }}
          submitLabel="שמירה"
          onSubmit={handleSave}
          onCancel={() => setIsEditing(false)}
          isPending={isSaving}
        />
      </li>
    );
  }

  const quantityLabel = formatQuantity(item);

  return (
    <li className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1 ps-4 pe-1 shadow-xs">
      <span dir="auto" className="flex-1 truncate text-base font-medium">
        {item.name}
      </span>
      {quantityLabel && <span className="text-sm text-muted">{quantityLabel}</span>}
      <Button variant="ghost" size="icon" aria-label="עריכת פריט" onClick={() => setIsEditing(true)}>
        <svg viewBox="0 0 20 20" fill="none" className="size-4.5" aria-hidden>
          <path
            d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Button>
      <Button variant="danger" size="icon" aria-label="מחיקת פריט" onClick={onDelete}>
        <svg viewBox="0 0 20 20" fill="none" className="size-4.5" aria-hidden>
          <path
            d="M4 6h12M8 6V4h4v2m-6.5 0l.7 10h7.6l.7-10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Button>
    </li>
  );
}
