"use client";

import Link from "next/link";

export default function UserDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-6 max-w-xl mx-auto text-center">
      <h1 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
        Không tải được thông tin user
      </h1>
      <p className="text-neutral-600 dark:text-neutral-400 mb-4 text-sm">
        {error.message}
      </p>
      <div className="flex gap-3 justify-center flex-wrap">
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 rounded hover:opacity-90"
        >
          Thử lại
        </button>
        <Link
          href="/users"
          className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          Về danh sách Users
        </Link>
      </div>
    </div>
  );
}
