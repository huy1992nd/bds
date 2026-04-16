import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Giá nhà đất — Tổng hợp thị trường BĐS Hà Nội & TP.HCM",
    template: "%s | Giá nhà đất",
  },
  description:
    "Tổng hợp giá nhà đất, giá bất động sản realtime từ các nguồn công khai. Theo dõi thị trường Hà Nội và TP. Hồ Chí Minh.",
  keywords: ["giá nhà đất", "bất động sản", "Hà Nội", "TP HCM", "giá BĐS", "thị trường nhà đất"],
  authors: [{ name: "Giá nhà đất" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Giá nhà đất",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#047857" },
    { media: "(prefers-color-scheme: dark)", color: "#064e3b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/95 backdrop-blur dark:border-emerald-950 dark:bg-slate-950/95">
          <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-emerald-700 dark:text-emerald-400">
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">BĐS</span>
              Giá nhà đất
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link href="/" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Trang chủ
              </Link>
              <Link href="/dashboard" className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400">
                Bảng giá
              </Link>
              <Link href="/chat" className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400">
                Hỏi đáp BĐS
              </Link>
              <Link href="/contact" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Liên hệ
              </Link>
            </div>
          </nav>
        </header>
        <main className="min-h-[calc(100vh-3.5rem)]">{children}</main>
        <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                © {new Date().getFullYear()} Giá nhà đất. Tổng hợp thông tin BĐS Hà Nội & TP.HCM.
              </p>
              <div className="flex gap-6 text-sm">
                <Link href="/dashboard" className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400">Bảng giá</Link>
                <Link href="/chat" className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400">Hỏi đáp BĐS</Link>
                <Link href="/contact" className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-200">Liên hệ</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
