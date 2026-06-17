export const BraceletMaterial = {
  Stainless_Steel: "Stainless_Steel",
  Gold: "Gold",
  Leather: "Leather",
  Rubber: "Rubber",
  NATO: "NATO",
  Titanium: "Titanium",
} as const;

export const BraceletStyle = {
  Oyster: "Oyster",
  Jubilee: "Jubilee",
  Pilot: "Pilot",
  President: "President",
} as const;

export type WatchBracelet = {
  style: typeof BraceletStyle;
  material: typeof BraceletMaterial;
  clasp: "Folding" | "Pin" | "Deployant";
  lugWidth: number;
};
