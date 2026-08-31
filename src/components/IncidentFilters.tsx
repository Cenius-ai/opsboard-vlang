"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import type { IncidentStatus, IncidentSeverity } from "@/lib/mock-data";

interface Props {
  currentStatus?: IncidentStatus;
  currentSeverity?: IncidentSeverity;
}

const STATUS_OPTIONS: { value: IncidentStatus | ""; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
];

const SEVERITY_OPTIONS: { value: IncidentSeverity | ""; label: string }[] = [
  { value: "", label: "All severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export function IncidentFilters({ currentStatus, currentSeverity }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const pushFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page"); // reset pagination on filter change
      router.push(`/incidents?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={currentStatus ?? ""}
        onChange={(e) => pushFilter("status", e.target.value)}
        className="rounded-btn border border-border bg-surface px-3 py-1.5 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <select
        value={currentSeverity ?? ""}
        onChange={(e) => pushFilter("severity", e.target.value)}
        className="rounded-btn border border-border bg-surface px-3 py-1.5 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {SEVERITY_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {(currentStatus || currentSeverity) && (
        <button
          onClick={() => router.push("/incidents")}
          className="rounded-btn px-3 py-1.5 text-sm text-muted hover:text-fg transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
