"use client";

import { useState } from "react";
import { Button } from "../../ui/button/Button";
import { Mode, type ModeType } from "../types";
import { AddItemForm } from "./AddItemForm";
import { EditItemRow } from "./EditItemRow";
import { useItemMutations, useItems } from "./hooks";
import { ModeToggle } from "./ModeToggle";
import { ShopItemRow } from "./ShopItemRow";

export function GroceryListPage() {
  const [mode, setMode] = useState<ModeType>(Mode.Shop);
  const itemsQuery = useItems();
  const { addItem, editItem, removeItem, toggleItem, resetMarks } = useItemMutations();

  const items = itemsQuery.data ?? [];
  const completedCount = items.filter((item) => item.completed).length;

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-4 pb-10">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Groceries</h1>
        <ModeToggle mode={mode} onModeChange={setMode} />
      </header>

      {mode === Mode.Edit && (
        <AddItemForm
          onAdd={(values) => addItem.mutate(values)}
          isPending={addItem.isPending}
        />
      )}

      {itemsQuery.isLoading ? (
        <p className="py-10 text-center text-muted">Loading…</p>
      ) : items.length === 0 ? (
        <p className="py-10 text-center text-muted">
          {mode === Mode.Edit
            ? "No items yet — add your first one above."
            : "The list is empty. Switch to Edit to add items."}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((item) =>
            mode === Mode.Shop ? (
              <ShopItemRow
                key={item.id}
                item={item}
                onToggle={() =>
                  toggleItem.mutate({ id: item.id, completed: !item.completed })
                }
              />
            ) : (
              <EditItemRow
                key={item.id}
                item={item}
                onSave={(values) => editItem.mutate({ id: item.id, input: values })}
                onDelete={() => removeItem.mutate(item.id)}
                isSaving={editItem.isPending}
              />
            )
          )}
        </ul>
      )}

      {mode === Mode.Shop && completedCount > 0 && (
        <Button
          variant="outline"
          size="lg"
          onClick={() => resetMarks.mutate()}
          disabled={resetMarks.isPending}
        >
          Reset {completedCount} marked {completedCount === 1 ? "item" : "items"}
        </Button>
      )}
    </main>
  );
}
