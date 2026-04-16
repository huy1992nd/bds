import Link from "next/link";
import { getUser } from "./getUser";

type User = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  username?: string;
};

function DetailRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string | undefined;
  href?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400 min-w-[5.5rem]">
        {label}
      </span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-900 dark:text-white underline decoration-amber-500/50 hover:decoration-amber-500"
        >
          {value}
        </a>
      ) : (
        <span className="text-slate-900 dark:text-white">{value}</span>
      )}
    </div>
  );
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = (await getUser(userId)) as User;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/users"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Về danh sách Users
        </Link>
        <Link
          href={`/users/${userId}/edit`}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-400"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Chỉnh sửa
        </Link>
      </div>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-6 dark:border-slate-700 dark:bg-slate-800/80">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-2xl font-bold text-amber-600 dark:bg-amber-500/25 dark:text-amber-400">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {user.name}
              </h1>
              {user.username && (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  @{user.username}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          <dl className="space-y-4">
            <div>
              <DetailRow label="Email" value={user.email} />
            </div>
            <div>
              <DetailRow label="Điện thoại" value={user.phone} />
            </div>
            <div>
              <DetailRow
                label="Website"
                value={user.website}
                href={
                  user.website?.startsWith("http")
                    ? user.website
                    : user.website
                      ? `https://${user.website}`
                      : undefined
                }
              />
            </div>
          </dl>
        </div>
      </article>
    </div>
  );
}
