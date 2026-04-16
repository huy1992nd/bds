import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trang chủ",
  description:
    "Tổng hợp giá nhà đất Hà Nội và TP. Hồ Chí Minh từ các nguồn công khai. Cập nhật realtime, bảng giá theo khu vực và loại hình.",
  openGraph: {
    title: "Giá nhà đất — BĐS Hà Nội & TP.HCM",
    description: "Tổng hợp giá bất động sản realtime thị trường Hà Nội và TP. Hồ Chí Minh.",
  },
};

function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Giá nhà đất",
    description: "Tổng hợp giá nhà đất, giá bất động sản từ các nguồn công khai — Hà Nội & TP. Hồ Chí Minh.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    inLanguage: "vi",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 px-4 py-24 text-white sm:px-6 sm:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300/90">
            Tổng hợp thông tin bất động sản
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Giá nhà đất
            <br />
            <span className="text-emerald-300">Hà Nội & TP. Hồ Chí Minh</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-emerald-100/90 sm:text-xl">
            Theo dõi giá nhà, giá đất realtime từ các nguồn công khai. Cập nhật liên tục theo khu vực và loại hình BĐS.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 font-semibold text-emerald-800 shadow-lg transition hover:bg-emerald-50"
            >
              Xem bảng giá
            </Link>
            <Link
              href="/listings"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/60 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              Tin rao BĐS
            </Link>
            <Link
              href="/chat"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/60 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              Hỏi đáp BĐS
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/60 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </section>

      {/* Hai thị trường */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          Hai thị trường trọng điểm
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Dữ liệu giá được tổng hợp theo khu vực và loại hình: chung cư, nhà riêng, đất nền.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          <Link
            href="/dashboard?city=ha-noi"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-emerald-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-800"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
              Hà Nội
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Giá nhà đất các quận nội thành và vùng lân cận. Cập nhật theo nguồn công khai.
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Xem bảng giá
              <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </span>
          </Link>
          <Link
            href="/dashboard?city=ho-chi-minh"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-emerald-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-800"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
              TP. Hồ Chí Minh
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Giá nhà đất các quận trung tâm và ngoại thành. Số liệu tổng hợp realtime.
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Xem bảng giá
              <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-100 dark:bg-slate-900/50">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Xem giá cập nhật ngay
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Bảng giá tổng hợp từ nhiều nguồn, cập nhật liên tục.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-emerald-600 px-6 font-medium text-white transition hover:bg-emerald-500"
          >
            Mở bảng giá
          </Link>
        </div>
      </section>
    </>
  );
}
