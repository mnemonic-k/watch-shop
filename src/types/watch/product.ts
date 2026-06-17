import type { Maybe } from "../common";
import type { WatchBracelet } from "./bracelet";
import type { WatchCase } from "./case";
import type { WatchCommercialInfo } from "./commercials";
import type { WatchMovement } from "./movement";

export type Watch = {
  id: number;
  coreInfo: WatchCore;
  commercialInfo: WatchCommercialInfo;
  movement?: Maybe<WatchMovement>;
  case?: Maybe<WatchCase>;
  bracelet?: Maybe<WatchBracelet>;
};

export type WatchCore = {
  name: string;
  brand: string;
  collection: string;
  model: string;
  year: number;
  description?: Maybe<string>;
  imageUrl?: Maybe<string>;
};
