export default function UserDetailLoading() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-6 flex justify-between">
        <div className="h-5 w-32 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
        <div className="h-9 w-24 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse" />
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/50">
        <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-6 dark:border-slate-700 dark:bg-slate-800/80">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 rounded-2xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="space-y-2">
              <div className="h-7 w-40 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
              <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            </div>
          </div>
        </div>
        <div className="space-y-4 px-6 py-6">
          <div className="flex gap-3">
            <div className="h-4 w-20 shrink-0 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="h-4 w-48 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
          </div>
          <div className="flex gap-3">
            <div className="h-4 w-20 shrink-0 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="h-4 w-36 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
          </div>
          <div className="flex gap-3">
            <div className="h-4 w-20 shrink-0 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
            <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
