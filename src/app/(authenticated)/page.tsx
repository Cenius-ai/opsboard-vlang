import { getMetrics } from "@/lib/mock-data";
import { MetricCard } from "@/components/MetricCard";

export default function DashboardPage() {
  const metrics = getMetrics();

  return (
    <div>
      <h1 className="font-sans text-xl font-semibold tracking-tight text-fg">
        Dashboard
      </h1>
      <p className="mt-1 text-sm text-muted">
        Key operational metrics at a glance
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <MetricCard key={m.id} metric={m} />
        ))}
      </div>

      {/* Quick summary strip */}
      <div className="mt-8 rounded-card border border-border bg-surface px-5 py-4">
        <p className="text-sm font-medium text-fg">System status</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 rounded-full bg-ok" />
          <span className="text-sm text-muted">
            All systems operational — last checked 2 minutes ago
          </span>
        </div>
      </div>
    </div>
  );
}
