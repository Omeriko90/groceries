import { useMutation, useQueryClient, type QueryClient } from "@tanstack/react-query";
import {
  bulkSetOnList,
  createItem,
  deleteItem,
  resetItems,
  updateItem,
} from "../../../../lib/api";
import type { GroceryItem, ItemInput } from "../../types";
import { itemsQueryKey } from "./useItems";

async function snapshotItems(queryClient: QueryClient) {
  await queryClient.cancelQueries({ queryKey: itemsQueryKey });
  return queryClient.getQueryData<GroceryItem[]>(itemsQueryKey);
}

function patchItems(
  queryClient: QueryClient,
  patch: (item: GroceryItem) => GroceryItem
) {
  queryClient.setQueryData<GroceryItem[]>(itemsQueryKey, (items) => items?.map(patch));
}

export function useItemMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: itemsQueryKey });
  const restore = (
    _error: Error,
    _variables: unknown,
    context: { previous?: GroceryItem[] } | undefined
  ) => {
    if (context?.previous) queryClient.setQueryData(itemsQueryKey, context.previous);
  };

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
      const previous = await snapshotItems(queryClient);
      patchItems(queryClient, (item) =>
        item.id === id
          ? { ...item, completed, completedAt: completed ? new Date().toISOString() : null }
          : item
      );
      return { previous };
    },
    onError: restore,
    onSettled: invalidate,
  });

  const toggleOnList = useMutation({
    mutationFn: ({ id, onList }: { id: string; onList: boolean }) =>
      updateItem(id, { onList }),
    onMutate: async ({ id, onList }) => {
      const previous = await snapshotItems(queryClient);
      patchItems(queryClient, (item) =>
        item.id === id
          ? {
              ...item,
              onList,
              listedAt: onList ? new Date().toISOString() : null,
              completed: false,
              completedAt: null,
            }
          : item
      );
      return { previous };
    },
    onError: restore,
    onSettled: invalidate,
  });

  const setListBulk = useMutation({
    mutationFn: ({ ids, onList }: { ids: string[]; onList: boolean }) =>
      bulkSetOnList(ids, onList),
    onMutate: async ({ ids, onList }) => {
      const previous = await snapshotItems(queryClient);
      const idSet = new Set(ids);
      patchItems(queryClient, (item) =>
        idSet.has(item.id)
          ? {
              ...item,
              onList,
              listedAt: onList ? new Date().toISOString() : null,
              completed: false,
              completedAt: null,
            }
          : item
      );
      return { previous };
    },
    onError: restore,
    onSettled: invalidate,
  });

  const resetMarks = useMutation({
    mutationFn: resetItems,
    onMutate: async () => {
      const previous = await snapshotItems(queryClient);
      patchItems(queryClient, (item) =>
        item.completed
          ? { ...item, completed: false, completedAt: null, onList: false, listedAt: null }
          : item
      );
      return { previous };
    },
    onError: restore,
    onSettled: invalidate,
  });

  return { addItem, editItem, removeItem, toggleItem, toggleOnList, setListBulk, resetMarks };
}
