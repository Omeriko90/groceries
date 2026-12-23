"use client";

import Link from "next/link";
import { useState } from "react";
import { DuplicateItemError } from "../../../lib/api";
import { Button } from "../../ui/button/Button";
import { Input } from "../../ui/input/Input";
import type { ItemFormValues } from "../itemFormSchema";
import { sortCatalogItems, sortListItems } from "../sortItems";
import { Mode, type ModeType } from "../types";
import { CatalogPickRow } from "./CatalogPickRow";
import { useItemMutations, useItems } from "./hooks";
import { ItemForm } from "./ItemForm";
import { ModeToggle } from "./ModeToggle";
import { ShopItemRow } from "./ShopItemRow";

export function GroceryListPage() {
  const [mode, setMode] = useState<ModeType>(Mode.Shop);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const itemsQuery = useItems();
  const { addItem, editItem, toggleItem, toggleOnList, setListBulk, resetMarks } =
    useItemMutations();

  const items = itemsQuery.data ?? [];
  const normalizedSearch = searchTerm.trim();
  const listItems = sortListItems(items.filter((item) => item.onList));
  const catalogItems = sortCatalogItems(items);
  const completedCount = listItems.filter((item) => item.completed).length;
  const loweredSearch = normalizedSearch.toLowerCase();
  const visibleItems = (mode === Mode.Shop ? listItems : catalogItems).filter(
    (item) => !loweredSearch || item.name.toLowerCase().includes(loweredSearch)
  );
  const hasExactMatch = items.some((item) => item.name.toLowerCase() === loweredSearch);
  const showAddButton = mode === Mode.Edit && !!normalizedSearch && !hasExactMatch;
  const allVisibleOnList =
    visibleItems.length > 0 && visibleItems.every((item) => item.onList);

  const handleModeChange = (nextMode: ModeType) => {
    setMode(nextMode);
    setSearchTerm("");
    setIsAdding(false);
  };

  const handleAdd = (values: ItemFormValues) => {
    addItem.mutate(
      { ...values, onList: true },
      {
        onError: (error) => {
          if (error instanceof DuplicateItemError) {
            toggleOnList.mutate({ id: error.id, onList: true });
          }
        },
        onSettled: () => {
          setIsAdding(false);
          setSearchTerm("");
        },
      }
    );
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 pb-10">
      <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-3 bg-background px-4 pt-4 pb-3">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">רשימת קניות</h1>
          <div className="flex items-center gap-1">
            <ModeToggle mode={mode} onModeChange={handleModeChange} />
            <Link
              href="/catalog"
              aria-label="קטלוג"
              className="flex size-10 items-center justify-center rounded-lg text-muted active:bg-accent"
            >
              <svg viewBox="0 0 20 20" fill="none" className="size-5" aria-hidden>
                <path
                  d="M4 4h5v5H4V4zm7 0h5v5h-5V4zM4 11h5v5H4v-5zm7 0h5v5h-5v-5z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </header>
        {(items.length > 0 || mode === Mode.Edit) && (
          <Input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={mode === Mode.Shop ? "חיפוש ברשימה" : "חיפוש או הוספת מוצר"}
          />
        )}
      </div>

      {isAdding && (
        <ItemForm
          defaultValues={{ name: normalizedSearch }}
          submitLabel="הוספה"
          onSubmit={handleAdd}
          onCancel={() => setIsAdding(false)}
          isPending={addItem.isPending}
        />
      )}

      {mode === Mode.Edit && visibleItems.length > 0 && (
        <div className="flex justify-end">
          <Button
            variant="link"
            size="sm"
            disabled={setListBulk.isPending}
            onClick={() =>
              setListBulk.mutate({
                ids: visibleItems.map((item) => item.id),
                onList: !allVisibleOnList,
              })
            }
          >
            {allVisibleOnList ? "נקה הכל" : "בחירת הכל"}
          </Button>
        </div>
      )}

      {showAddButton && !isAdding && (
        <Button variant="secondary" size="lg" onClick={() => setIsAdding(true)}>
          הוספת ״{normalizedSearch}״
        </Button>
      )}

      {itemsQuery.isLoading ? (
        <p className="py-10 text-center text-muted">טוען…</p>
      ) : visibleItems.length === 0 ? (
        <p className="py-10 text-center text-muted">
          {normalizedSearch
            ? "לא נמצאו פריטים."
            : mode === Mode.Shop
              ? items.length === 0
                ? "הרשימה ריקה — עברו לעריכה כדי להוסיף מוצרים."
                : "הרשימה ריקה — עברו לעריכה לבחור מוצרים מהקטלוג."
              : "הקטלוג ריק — הקלידו שם מוצר בחיפוש כדי להוסיף אותו."}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleItems.map((item) =>
            mode === Mode.Shop ? (
              <ShopItemRow
                key={item.id}
                item={item}
                onToggle={() =>
                  toggleItem.mutate({ id: item.id, completed: !item.completed })
                }
              />
            ) : (
              <CatalogPickRow
                key={item.id}
                item={item}
                onToggleList={() =>
                  toggleOnList.mutate({ id: item.id, onList: !item.onList })
                }
                onSave={(values) => editItem.mutate({ id: item.id, input: values })}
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
          סיום קנייה ({completedCount})
        </Button>
      )}
    </main>
  );
}
