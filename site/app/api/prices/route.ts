import { NextResponse } from "next/server";
import type { PriceItem } from "@/lib/prices";
import type { ListingItem } from "@/lib/listings";
import { aggregateListingsToPriceStats } from "@/lib/prices/aggregate";

export type { PriceItem };

const BDS_API = process.env.BDS_API_URL ?? "http://localhost:3001";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city") as "ha-noi" | "ho-chi-minh" | null;

  const source = "backend";
  let data: PriceItem[] = [];
  let sourceNote: string;
  let lastUpdated = new Date().toISOString();

  // TP.HCM: Backend chỉ crawl Hà Nội → trả rỗng, không dùng fake
  if (city === "ho-chi-minh") {
    return NextResponse.json({
      data: [],
      lastUpdated,
      sourceNote:
        "Backend hiện chỉ có tin Hà Nội. Chọn tab Hà Nội để xem dữ liệu từ Batdongsan.com.vn.",
      source,
    });
  }

  // Chỉ lấy từ Backend GET /api/listings — không fallback mock/Biggee
  try {
    const res = await fetch(`${BDS_API}/api/listings?limit=500&offset=0`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return NextResponse.json({
        data: [],
        lastUpdated,
        sourceNote:
          "Không kết nối được Backend. Kiểm tra BDS_API_URL và server Nest (port 3001).",
        source,
      });
    }
    const json = (await res.json()) as { data?: ListingItem[]; total?: number };
    const listings = Array.isArray(json?.data) ? json.data : [];
    if (listings.length === 0) {
      return NextResponse.json({
        data: [],
        lastUpdated,
        sourceNote:
          "Chưa có tin rao trong DB. Chạy scrape: POST http://localhost:3001/api/scraper/run",
        source,
      });
    }
    data = aggregateListingsToPriceStats(listings);
    const latest = listings.reduce(
      (a, b) => (a && b.scrapedAt && a > b.scrapedAt ? a : b.scrapedAt || a),
      ""
    );
    if (latest) lastUpdated = latest;
    return NextResponse.json({
      data,
      lastUpdated,
      sourceNote:
        "Dữ liệu tổng hợp từ tin rao Batdongsan.com.vn (GET /api/listings).",
      source,
    });
  } catch {
    return NextResponse.json({
      data: [],
      lastUpdated,
      sourceNote:
        "Không kết nối được Backend (BDS_API_URL). Bật server Nest và thử lại.",
      source,
    });
  }
}
