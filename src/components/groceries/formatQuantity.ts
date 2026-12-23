import { Unit, type GroceryItem } from "./types";

export function formatQuantity(item: GroceryItem) {
  if (item.quantity === null) return "";
  return item.unit === Unit.Kg ? `${item.quantity} kg` : `×${item.quantity}`;
}
