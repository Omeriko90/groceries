import { useQuery } from "@tanstack/react-query";
import { fetchItems } from "../../../../lib/api";

export const itemsQueryKey = ["items"];

export function useItems() {
  return useQuery({ queryKey: itemsQueryKey, queryFn: fetchItems });
}
