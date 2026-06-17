import type { Maybe } from "../common";

export type Movement = "Automatic" | "Manual" | "Quartz";

export type WatchMovement = {
  movementType: Movement;
  caliber?: Maybe<string>;
  powerReserve?: Maybe<number>;
  frequency?: Maybe<number>;
  jewels?: Maybe<number>;
};
