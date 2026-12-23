export const Unit = {
  Count: "COUNT",
  Kg: "KG",
} as const;
export type UnitType = (typeof Unit)[keyof typeof Unit];

export const Mode = {
  Shop: "shop",
  Edit: "edit",
} as const;
export type ModeType = (typeof Mode)[keyof typeof Mode];

export type GroceryItem = {
  id: string;
  name: string;
  quantity: number | null;
  unit: UnitType;
  completed: boolean;
  completedAt: string | null;
  onList: boolean;
  listedAt: string | null;
};

export type ItemInput = {
  name: string;
  quantity: number | null;
  unit: UnitType;
  onList?: boolean;
};

export type ItemPatch = Partial<ItemInput> & {
  completed?: boolean;
  onList?: boolean;
};
