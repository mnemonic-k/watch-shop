export type Condition = "New" | "Pre-owned" | "Vintage";

export type Currency = "EUR" | "USD";

export type WatchCommercialInfo = {
  price: number;
  currency: Currency;
  condition: Condition;
  isLimitedEdition: boolean;
  serialNumber?: string;
};
