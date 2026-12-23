import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createItem, deleteItem, resetItems, updateItem } from "../../../../lib/api";
import type { GroceryItem, ItemInput } from "../../types";
import { itemsQueryKey } from "./useItems";

export function useItemMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: itemsQueryKey });

  const addItem = useMutation({
    mutationFn: (input: ItemInput) => createItem(input),
    onSettled: invalidate,
  });

  const editItem = useMutation({
    mutationFn: ({ id, input }: { id: string; input: ItemInput }) => updateItem(id, input),
    onSettled: invalidate,
  });

  const removeItem = useMutation({
    mutationFn: (id: string) => deleteItem(id),
    onSettled: invalidate,
  });

  const toggleItem = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      updateItem(id, { completed }),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: itemsQueryKey });
      const previous = queryClient.getQueryData<GroceryItem[]>(itemsQueryKey);
      queryClient.setQueryData<GroceryItem[]>(itemsQueryKey, (items) => {
        if (!items) return items;
        const updated = items.map((item) =>
          item.id === id ? { ...item, completed } : item
        );
        return [
          ...updated.filter((item) => !item.completed),
          ...updated.filter((item) => item.completed),
        ];
      });
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(itemsQueryKey, context.previous);
    },
    onSettled: invalidate,
  });

  const resetMarks = useMutation({
    mutationFn: resetItems,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: itemsQueryKey });
      const previous = queryClient.getQueryData<GroceryItem[]>(itemsQueryKey);
      queryClient.setQueryData<GroceryItem[]>(itemsQueryKey, (items) =>
        items?.map((item) => ({ ...item, completed: false }))
      );
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(itemsQueryKey, context.previous);
    },
    onSettled: invalidate,
  });

  return { addItem, editItem, removeItem, toggleItem, resetMarks };
}
