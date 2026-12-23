import { useState } from "react";
import { Button } from "../../ui/button/Button";
import { cn } from "../../ui/utils";
import { formatQuantity } from "../formatQuantity";
import type { ItemFormValues } from "../itemFormSchema";
import type { GroceryItem } from "../types";
import { ItemForm } from "./ItemForm";

type CatalogPickRowProps = {
  item: GroceryItem;
  onToggleList: () => void;
  onSave: (values: ItemFormValues) => void;
  isSaving?: boolean;
};

export function CatalogPickRow({ item, onToggleList, onSave, isSaving }: CatalogPickRowProps) {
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
    <li
      className={cn(
        "flex items-center gap-2 rounded-xl border py-1 ps-1 pe-1 shadow-xs transition-colors",
        item.onList ? "border-sage bg-success" : "border-border bg-surface"
      )}
    >
      <button
        type="button"
        onClick={onToggleList}
        className="flex min-w-0 flex-1 items-center gap-3 py-2 ps-3 text-start"
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
            item.onList
              ? "border-sage bg-sage text-sage-foreground"
              : "border-border bg-surface text-muted"
          )}
        >
          {item.onList ? (
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <path
                d="M3 8.5L6.5 12L13 4.5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
        <span dir="auto" className="min-w-0 flex-1 truncate text-base font-medium">
          {item.name}
        </span>
        {quantityLabel && <span className="text-sm text-muted">{quantityLabel}</span>}
      </button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="עריכת פריט"
        onClick={() => setIsEditing(true)}
      >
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
    </li>
  );
}
