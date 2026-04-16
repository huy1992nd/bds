import type { Metadata } from "next";
import Link from "next/link";
import type { ListingItem } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Tin rao BĐS Hà Nội",
  description:
    "Tin mua bán căn hộ chung cư Hà Nội từ Batdongsan.com.vn. Cập nhật hàng ngày.",
};

async function getListings(
  limit = 50,
  offset = 0
): Promise<{ data: ListingItem[]; total: number }> {
  const fallback = { data: [] as ListingItem[], total: 0 };
  try {
    const base = process.env.NEXT_URL ?? "http://localhost:3000";
    const url = `${base}/api/listings?limit=${limit}&offset=${offset}`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return fallback;
    const json = await res.json();
    return {
      data: Array.isArray(json?.data) ? json.data : [],
      total: typeof json?.total === "number" ? json.total : 0,
    };
  } catch {
    return fallback;
  }
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const pageNum = Math.max(1, parseInt(page ?? "1", 10));
  const limit = 20;
  const offset = (pageNum - 1) * limit;

  const { data, total } = await getListings(limit, offset);
  const totalPages = Math.ceil(total / limit) || 1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Tin rao BĐS Hà Nội
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Căn hộ chung cư từ Batdongsan.com.vn — cập nhật hàng ngày
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {total} tin
          </span>
          <Link
            href="/dashboard"
            className="text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
          >
            Bảng giá
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Trang chủ
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        {data.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-800/50">
            <p className="text-slate-500 dark:text-slate-400">
              Chưa có tin nào. Chạy scrape trên server (POST /api/scraper/run) hoặc đợi cron hàng ngày.
            </p>
          </div>
        ) : (
          data.map((item: ListingItem) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-800"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                  >
                    {item.title}
                  </a>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                    {item.price != null && (
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">
                        {item.price}
                      </span>
                    )}
                    {item.area != null && <span>{item.area}</span>}
                    {item.location != null && <span>{item.location}</span>}
                  </div>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                    Cập nhật:{" "}
                    {item.scrapedAt
                      ? new Date(item.scrapedAt).toLocaleString("vi-VN")
                      : "—"}
                  </p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-100 hover:text-emerald-800 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-emerald-900/40 dark:hover:text-emerald-300"
                >
                  Xem tin
                </a>
              </div>
            </article>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <nav className="mt-8 flex justify-center gap-2">
          {pageNum > 1 && (
            <Link
              href={`/listings?page=${pageNum - 1}`}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Trước
            </Link>
          )}
          <span className="flex items-center px-4 py-2 text-sm text-slate-500 dark:text-slate-400">
            Trang {pageNum} / {totalPages}
          </span>
          {pageNum < totalPages && (
            <Link
              href={`/listings?page=${pageNum + 1}`}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Sau
            </Link>
          )}
        </nav>
      )}

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          ← Về trang chủ
        </Link>
      </div>
    </div>
  );
}
