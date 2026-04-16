import type { Metadata } from "next";
import Link from "next/link";
import type { ListingItem } from "@/lib/listings";
import { aggregateListingsToPriceStats } from "@/lib/prices/aggregate";

export const metadata: Metadata = {
  title: "Bảng giá nhà đất",
  description:
    "Bảng giá nhà đất realtime Hà Nội và TP. Hồ Chí Minh. Tổng hợp từ các nguồn công khai.",
};

type PriceItem = {
  id: string;
  city: string;
  cityLabel: string;
  district: string;
  type: string;
  typeLabel: string;
  pricePerSqm: number;
  priceDisplay: string;
  changePercent: number;
  source: string;
  updatedAt: string;
};

const BDS_API = process.env.BDS_API_URL ?? "http://localhost:3001";

async function getPrices(city?: string): Promise<{
  data: PriceItem[];
  lastUpdated: string | null;
  sourceNote: string;
  source: string;
}> {
  const fallback = { data: [] as PriceItem[], lastUpdated: null, sourceNote: "", source: "mock" };
  if (city === "ho-chi-minh") {
    return {
      data: [],
      lastUpdated: null,
      sourceNote: "Backend hiện chỉ có tin Hà Nội. Chọn tab Hà Nội để xem dữ liệu từ Batdongsan.com.vn.",
      source: "backend",
    };
  }
  try {
    const res = await fetch(`${BDS_API}/api/listings?limit=500&offset=0`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return {
        ...fallback,
        sourceNote: "Không kết nối được Backend. Kiểm tra BDS_API_URL và server Nest (port 3001).",
        source: "backend",
      };
    }
    const json = (await res.json()) as { data?: ListingItem[]; total?: number };
    const listings = Array.isArray(json?.data) ? json.data : [];
    if (listings.length === 0) {
      return {
        data: [],
        lastUpdated: new Date().toISOString(),
        sourceNote: "Chưa có tin rao trong DB. Chạy scrape: POST /api/scraper/run",
        source: "backend",
      };
    }
    const data = aggregateListingsToPriceStats(listings);
    const latest = listings.reduce(
      (a, b) => (a && b.scrapedAt && a > b.scrapedAt ? a : b.scrapedAt || a),
      ""
    );
    return {
      data,
      lastUpdated: latest || new Date().toISOString(),
      sourceNote: "Dữ liệu tổng hợp từ tin rao Batdongsan.com.vn (GET /api/listings).",
      source: "backend",
    };
  } catch {
    return {
      ...fallback,
      sourceNote: "Không kết nối được Backend (BDS_API_URL). Bật server Nest và thử lại.",
      source: "backend",
    };
  }
}

/** Gọi trực tiếp Backend (Nest) — tránh self-request gây deadlock */
async function getListingsFromBackend() {
  try {
    const res = await fetch(`${BDS_API}/api/listings?limit=50&offset=0`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { total: 0, ok: false };
    const json = await res.json();
    return { total: json.total ?? 0, ok: true };
  } catch {
    return { total: 0, ok: false };
  }
}

function formatPrice(pricePerSqm: number) {
  if (pricePerSqm >= 1_000_000_000) return `${(pricePerSqm / 1_000_000_000).toFixed(1)} tỷ/m²`;
  return `${(pricePerSqm / 1_000_000).toFixed(0)} tr/m²`;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;
  const [pricesResult, listingsResult] = await Promise.all([
    getPrices(city),
    getListingsFromBackend(),
  ]);

  const data = Array.isArray(pricesResult?.data) ? pricesResult.data : [];
  const lastUpdated = pricesResult?.lastUpdated ?? null;
  const sourceNote = pricesResult?.sourceNote ?? "";
  const source = pricesResult?.source ?? "mock";
  const total = data.length;
  const avgPrice =
    total > 0
      ? data.reduce((s: number, i: PriceItem) => s + i.pricePerSqm, 0) / total
      : 0;
  const avgChange =
    total > 0
      ? data.reduce((s: number, i: PriceItem) => s + i.changePercent, 0) / total
      : 0;

  const tabs = [
    { value: "all", label: "Tất cả", href: "/dashboard" },
    { value: "ha-noi", label: "Hà Nội", href: "/dashboard?city=ha-noi" },
    { value: "ho-chi-minh", label: "TP. Hồ Chí Minh", href: "/dashboard?city=ho-chi-minh" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Bảng giá nhà đất
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Tổng hợp từ nguồn công khai — Hà Nội & TP. Hồ Chí Minh
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {lastUpdated && (
            <span className="text-slate-500 dark:text-slate-400">
              Cập nhật: {new Date(lastUpdated).toLocaleString("vi-VN")}
            </span>
          )}
          {source === "backend" && (
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              Nguồn: Backend (Batdongsan.com.vn)
            </span>
          )}
          {source === "biggee" && (
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              Nguồn: Biggee.vn
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/50">
        {tabs.map((tab) => {
          const isActive =
            (tab.value === "all" && !city) ||
            (tab.value === "ha-noi" && city === "ha-noi") ||
            (tab.value === "ho-chi-minh" && city === "ho-chi-minh");
          return (
            <Link
              key={tab.value}
              href={tab.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-white text-emerald-700 shadow dark:bg-slate-700 dark:text-emerald-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800/50">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Số mẫu</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{total}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800/50">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Giá TB/m²</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {total ? formatPrice(avgPrice) : "—"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800/50">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Biến động TB</p>
          <p className={`mt-1 text-2xl font-bold ${avgChange >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
            {total ? `${avgChange >= 0 ? "+" : ""}${avgChange.toFixed(1)}%` : "—"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800/50">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Tin rao BĐS (Backend)</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {listingsResult.ok ? listingsResult.total : "—"}
          </p>
          {!listingsResult.ok && (
            <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">Chưa kết nối server</p>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Khu vực</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Loại hình</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Giá/m²</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Biến động</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Nguồn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                    Chưa có dữ liệu. Thử chọn thành phố khác.
                  </td>
                </tr>
              ) : (
                data.map((row: PriceItem) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900 dark:text-white">
                      {row.district}
                      <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">({row.cityLabel})</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">{row.typeLabel}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">{row.priceDisplay}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <span className={row.changePercent >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}>
                        {row.changePercent >= 0 ? "+" : ""}{row.changePercent}%
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{row.source}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {sourceNote && (
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {sourceNote}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/listings"
          className="text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Tin rao BĐS Hà Nội
        </Link>
        <Link
          href="/"
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← Về trang chủ
        </Link>
      </div>
    </div>
  );
}
