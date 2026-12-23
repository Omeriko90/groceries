"use client";

import Link from "next/link";
import { useState } from "react";
import { DuplicateItemError } from "../../../lib/api";
import { Input } from "../../ui/input/Input";
import { AddItemForm } from "../GroceryListPage/AddItemForm";
import { EditItemRow } from "../GroceryListPage/EditItemRow";
import { useItemMutations, useItems } from "../GroceryListPage/hooks";
import type { ItemFormValues } from "../itemFormSchema";
import { sortCatalogItems } from "../sortItems";

export function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [duplicateName, setDuplicateName] = useState<string | null>(null);
  const itemsQuery = useItems();
  const { addItem, editItem, removeItem } = useItemMutations();

  const items = sortCatalogItems(itemsQuery.data ?? []);
  const loweredSearch = searchTerm.trim().toLowerCase();
  const visibleItems = items.filter(
    (item) => !loweredSearch || item.name.toLowerCase().includes(loweredSearch)
  );

  const handleAdd = (values: ItemFormValues) => {
    setDuplicateName(null);
    addItem.mutate(
      { ...values, onList: false },
      {
        onError: (error) => {
          if (error instanceof DuplicateItemError) setDuplicateName(values.name);
        },
      }
    );
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 pb-10">
      <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-3 bg-background px-4 pt-4 pb-3">
        <header className="flex items-center gap-2">
          <h1 className="flex-1 text-2xl font-semibold">קטלוג</h1>
          <Link
            href="/"
            aria-label="חזרה לרשימה"
            className="flex size-10 items-center justify-center rounded-lg text-muted active:bg-accent"
          >
            <svg viewBox="0 0 20 20" fill="none" className="size-5 rtl:rotate-180" aria-hidden>
              <path
                d="M8 4l-6 6 6 6M2 10h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </header>
        <Input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="חיפוש בקטלוג"
        />
      </div>

      <AddItemForm onAdd={handleAdd} isPending={addItem.isPending} />
      {duplicateName && (
        <p className="text-center text-sm text-danger">״{duplicateName}״ כבר קיים בקטלוג.</p>
      )}

      {itemsQuery.isLoading ? (
        <p className="py-10 text-center text-muted">טוען…</p>
      ) : visibleItems.length === 0 ? (
        <p className="py-10 text-center text-muted">
          {loweredSearch ? "לא נמצאו פריטים." : "הקטלוג ריק — הוסיפו את המוצר הראשון למעלה."}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleItems.map((item) => (
            <EditItemRow
              key={item.id}
              item={item}
              onSave={(values) => editItem.mutate({ id: item.id, input: values })}
              onDelete={() => removeItem.mutate(item.id)}
              isSaving={editItem.isPending}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
