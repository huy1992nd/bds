/**
 * Tin rao BĐS từ server (Nest API /api/listings).
 * Map với response GET /api/listings của server.
 */
export type ListingItem = {
  id: number;
  title: string;
  price: string | null;
  area: string | null;
  location: string | null;
  url: string;
  externalId: string | null;
  /** ISO date string */
  scrapedAt: string;
};

export type ListingsResponse = {
  data: ListingItem[];
  total: number;
};
