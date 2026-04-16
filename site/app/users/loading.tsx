export default function UsersLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8">
        <div className="h-8 w-32 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse" />
        <div className="mt-2 h-5 w-64 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/50"
          >
            <div className="h-12 w-12 shrink-0 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
              <div className="h-3 w-36 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
