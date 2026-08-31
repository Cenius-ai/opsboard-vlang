export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div>
        <div className="h-7 w-32 rounded bg-neutral-200" />
        <div className="mt-1 h-5 w-56 rounded bg-neutral-100" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="rounded-card border border-border bg-surface px-5 py-4"
          >
            <div className="h-3 w-24 rounded bg-neutral-200" />
            <div className="mt-3 h-8 w-16 rounded bg-neutral-100" />
            <div className="mt-2 h-4 w-20 rounded bg-neutral-100" />
          </div>
        ))}
      </div>
      <div className="h-16 rounded-card border border-border bg-surface" />
    </div>
  );
}
