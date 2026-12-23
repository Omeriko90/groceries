import type { GroceryItem, ItemInput, ItemPatch } from "../components/groceries/types";

export class DuplicateItemError extends Error {
  id: string;

  constructor(id: string) {
    super("duplicate item");
    this.id = id;
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (response.status === 409) {
    const body = (await response.json()) as { id: string };
    throw new DuplicateItemError(body.id);
  }
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}

function jsonInit(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export function fetchItems() {
  return request<GroceryItem[]>("/api/items");
}

export function createItem(input: ItemInput) {
  return request<GroceryItem>("/api/items", jsonInit("POST", input));
}

export function updateItem(id: string, input: ItemPatch) {
  return request<GroceryItem>(`/api/items/${id}`, jsonInit("PATCH", input));
}

export function deleteItem(id: string) {
  return request<{ ok: boolean }>(`/api/items/${id}`, { method: "DELETE" });
}

export function bulkSetOnList(ids: string[], onList: boolean) {
  return request<{ ok: boolean }>("/api/items/bulk-list", jsonInit("POST", { ids, onList }));
}

export function resetItems() {
  return request<{ ok: boolean }>("/api/items/reset", { method: "POST" });
}
