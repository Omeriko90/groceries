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
};

export type ItemInput = {
  name: string;
  quantity: number | null;
  unit: UnitType;
};
