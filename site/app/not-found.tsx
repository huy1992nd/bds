import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-8xl font-bold text-neutral-200 dark:text-neutral-700 select-none">
        404
      </p>
      <h1 className="text-2xl font-semibold mt-4 text-neutral-800 dark:text-neutral-200">
        Trang không tồn tại
      </h1>
      <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-center max-w-sm">
        Liên kết bạn truy cập có thể đã bị xóa hoặc sai địa chỉ.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="px-5 py-2.5 bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          Về trang chủ
        </Link>
        <Link
          href="/users"
          className="px-5 py-2.5 border border-neutral-300 dark:border-neutral-600 rounded-lg font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          Xem Users
        </Link>
      </div>
    </div>
  );
}
