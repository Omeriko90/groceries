import type { GroceryItem } from "./types";

function timeValue(value: string | null) {
  return value ? Date.parse(value) : Number.MAX_SAFE_INTEGER;
}

export function sortListItems(items: GroceryItem[]) {
  return [...items].sort((first, second) => {
    if (first.completed !== second.completed) return first.completed ? 1 : -1;
    return first.completed
      ? timeValue(first.completedAt) - timeValue(second.completedAt)
      : timeValue(first.listedAt) - timeValue(second.listedAt);
  });
}

export function sortCatalogItems(items: GroceryItem[]) {
  return [...items].sort((first, second) => first.name.localeCompare(second.name, "he"));
}
