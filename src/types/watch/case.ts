export type CaseMaterial =
  | "StainlessSteel"
  | "Gold"
  | "Titanium"
  | "Platinum"
  | "Ceramic";

export type WatchCase = {
  caseMaterial: CaseMaterial;
  caseDiameter: number;
  caseThickness: number;
  waterResistance?: number;
  lugWidth?: number;
};
