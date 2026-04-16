import type { PriceItem } from "@/lib/prices/types";
import type { ListingItem } from "@/lib/listings";

function normalizeDistrict(location: string | null): string | null {
  if (!location?.trim()) return null;
  const parts = location.split(",").map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) return null;
  const cityNames = ["Hà Nội", "TP. Hồ Chí Minh"];
  const notCity = parts.filter((p) => !cityNames.includes(p));
  return notCity.length > 0 ? notCity[notCity.length - 1] : null;
}

function getDistrictFromUrl(url: string | null): string | null {
  if (!url) return null;
  try {
    const path = new URL(url).pathname;
    const match = path.match(/(?:phuong|xa)-([a-z0-9-]+)/i);
    if (!match) return null;
    const slug = match[1];
    const label = slug
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())
      .join(" ");
    return label || null;
  } catch {
    return null;
  }
}

function parsePriceVnd(s: string | null): number | null {
  if (!s?.trim()) return null;
  const t = s.trim().replace(/,/g, ".");
  const tyMatch = t.match(/^([\d.]+)\s*tỷ/i);
  if (tyMatch) return parseFloat(tyMatch[1]) * 1e9;
  const trMatch = t.match(/([\d.]+)\s*tr/i);
  if (trMatch) return parseFloat(trMatch[1]) * 1e6;
  return null;
}

function parseAreaSqm(s: string | null): number | null {
  if (!s?.trim()) return null;
  const m = s.trim().replace(/,/g, ".").match(/([\d.]+)\s*m²/i);
  return m ? parseFloat(m[1]) : null;
}

function parseAreaFromTitle(title: string | null): number | null {
  if (!title?.trim()) return null;
  const m = title.replace(/,/g, ".").match(/(\d+(?:\.\d+)?)\s*m\s*[²2]?/i);
  return m ? parseFloat(m[1]) : null;
}

function formatPriceDisplay(pricePerSqm: number): string {
  if (pricePerSqm >= 1e9) return `${(pricePerSqm / 1e9).toFixed(1)} tỷ/m²`;
  return `${Math.round(pricePerSqm / 1e6)} tr/m²`;
}

/** Tổng hợp listings thành bảng giá theo quận (dùng chung cho API route và dashboard). */
export function aggregateListingsToPriceStats(
  listings: ListingItem[]
): PriceItem[] {
  const byDistrict = new Map<
    string,
    { totalPricePerSqm: number; count: number; lastUpdated: string }
  >();

  for (const row of listings) {
    const district =
      normalizeDistrict(row.location) || getDistrictFromUrl(row.url) || "Hà Nội";
    const priceVnd = parsePriceVnd(row.price);
    const areaSqm = parseAreaSqm(row.area) ?? parseAreaFromTitle(row.title);
    if (priceVnd == null || areaSqm == null || areaSqm <= 0) continue;
    const pricePerSqm = priceVnd / areaSqm;
    const cur = byDistrict.get(district);
    const updated = row.scrapedAt || "";
    if (!cur) {
      byDistrict.set(district, {
        totalPricePerSqm: pricePerSqm,
        count: 1,
        lastUpdated: updated,
      });
    } else {
      cur.totalPricePerSqm += pricePerSqm;
      cur.count += 1;
      if (updated > cur.lastUpdated) cur.lastUpdated = updated;
    }
  }

  const result: PriceItem[] = [];
  let id = 0;
  for (const [district, agg] of byDistrict.entries()) {
    id++;
    const pricePerSqm = Math.round(agg.totalPricePerSqm / agg.count);
    result.push({
      id: `be-${id}`,
      city: "ha-noi",
      cityLabel: "Hà Nội",
      district,
      type: "chung-cu",
      typeLabel: "Chung cư",
      pricePerSqm,
      priceDisplay: formatPriceDisplay(pricePerSqm),
      changePercent: 0,
      source: "Batdongsan.com.vn",
      updatedAt: agg.lastUpdated,
    });
  }
  return result.sort((a, b) => a.district.localeCompare(b.district));
}
