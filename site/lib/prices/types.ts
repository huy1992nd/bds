export type PriceItem = {
  id: string;
  city: "ha-noi" | "ho-chi-minh";
  cityLabel: string;
  district: string;
  type: "chung-cu" | "nha-rieng" | "dat-nen";
  typeLabel: string;
  pricePerSqm: number;
  priceDisplay: string;
  changePercent: number;
  source: string;
  updatedAt: string;
};

export type PricesResponse = {
  data: PriceItem[];
  lastUpdated: string;
  sourceNote: string;
  source: "backend" | "biggee" | "mock";
};
