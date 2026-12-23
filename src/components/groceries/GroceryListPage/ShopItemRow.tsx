import { cn } from "../../ui/utils";
import { formatQuantity } from "../formatQuantity";
import type { GroceryItem } from "../types";

type ShopItemRowProps = {
  item: GroceryItem;
  onToggle: () => void;
};

export function ShopItemRow({ item, onToggle }: ShopItemRowProps) {
  const quantityLabel = formatQuantity(item);

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-start shadow-xs transition-colors",
          item.completed
            ? "border-sage bg-success"
            : "border-border bg-surface active:bg-accent"
        )}
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
            item.completed
              ? "border-sage bg-sage text-sage-foreground"
              : "border-border bg-surface"
          )}
        >
          {item.completed && (
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
              <path
                d="M3 8.5L6.5 12L13 4.5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
        <span
          dir="auto"
          className={cn(
            "flex-1 text-base font-medium",
            item.completed && "text-muted line-through"
          )}
        >
          {item.name}
        </span>
        {quantityLabel && <span className="text-sm text-muted">{quantityLabel}</span>}
      </button>
    </li>
  );
}
