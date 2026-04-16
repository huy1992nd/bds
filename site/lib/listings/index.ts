export type { ListingItem, ListingsResponse } from "./types";

export async function fetchListings(
  baseUrl: string,
  options?: { limit?: number; offset?: number }
): Promise<{ data: import("./types").ListingItem[]; total: number }> {
  const params = new URLSearchParams();
  if (options?.limit != null) params.set("limit", String(options.limit));
  if (options?.offset != null) params.set("offset", String(options.offset));
  const qs = params.toString();
  const url = qs ? `${baseUrl}/api/listings?${qs}` : `${baseUrl}/api/listings`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Listings API error: ${res.status}`);
  return res.json();
}
