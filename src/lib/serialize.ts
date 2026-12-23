import type { Item } from "@prisma/client";
import type { GroceryItem } from "../components/groceries/types";

export function serializeItem(item: Item): GroceryItem {
  return {
    id: item.id,
    name: item.name,
    quantity: item.quantity === null ? null : Number(item.quantity),
    unit: item.unit,
    completed: item.completed,
    completedAt: item.completedAt?.toISOString() ?? null,
    onList: item.onList,
    listedAt: item.listedAt?.toISOString() ?? null,
  };
}
