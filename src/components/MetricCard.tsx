import type { Metric } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Props {
  metric: Metric;
}

export function MetricCard({ metric }: Props) {
  const trendIcon =
    metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→";

  const trendColor =
    // For "Active Incidents" and "Open Alerts", up is bad
    metric.label === "Active Incidents" || metric.label === "Open Alerts"
      ? metric.trend === "up"
        ? "text-danger"
        : metric.trend === "down"
          ? "text-ok"
          : "text-muted"
      : // For MTTR, down is good; for System Health, up is good
        metric.trend === "up"
        ? "text-ok"
        : metric.trend === "down"
          ? metric.label === "Mean Time to Resolve"
            ? "text-ok"
            : "text-danger"
          : "text-muted";

  return (
    <div className="rounded-card border border-border bg-surface px-5 py-4">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">
        {metric.label}
      </p>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="font-mono text-metric font-semibold tabular-nums text-fg">
          {metric.value}
        </span>
        {metric.unit && (
          <span className="text-sm font-medium text-muted">{metric.unit}</span>
        )}
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className={cn("text-sm font-medium", trendColor)}>
          {trendIcon} {metric.changePercent}%
        </span>
        <span className="text-xs text-muted">vs last week</span>
      </div>
    </div>
  );
}
