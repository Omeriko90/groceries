import type { GroceryItem, ItemInput } from "../components/groceries/types";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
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

export function updateItem(id: string, input: Partial<ItemInput> & { completed?: boolean }) {
  return request<GroceryItem>(`/api/items/${id}`, jsonInit("PATCH", input));
}

export function deleteItem(id: string) {
  return request<{ ok: boolean }>(`/api/items/${id}`, { method: "DELETE" });
}

export function resetItems() {
  return request<{ ok: boolean }>("/api/items/reset", { method: "POST" });
}
