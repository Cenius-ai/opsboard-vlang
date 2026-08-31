import type { Incident } from "@/lib/mock-data";
import { getTeamMembers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Props {
  incidents: Incident[];
}

const statusLabel: Record<Incident["status"], string> = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
};

const severityLabel: Record<Incident["severity"], string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

const severityClass: Record<Incident["severity"], string> = {
  critical: "bg-danger/10 text-danger border-danger/25",
  high: "bg-warn/10 text-warn border-warn/25",
  medium: "bg-accent/10 text-accent border-accent/25",
  low: "bg-muted/10 text-muted border-border",
};

const statusClass: Record<Incident["status"], string> = {
  open: "bg-warn/10 text-warn border-warn/25",
  in_progress: "bg-accent/10 text-accent border-accent/25",
  resolved: "bg-ok/10 text-ok border-ok/25",
};

const members = getTeamMembers();

function getAssigneeName(assigneeId: string | null): string {
  if (!assigneeId) return "—";
  const m = members.find((t) => t.id === assigneeId);
  return m ? m.name : "—";
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function IncidentsTable({ incidents }: Props) {
  if (incidents.length === 0) {
    return (
      <div className="rounded-card border border-border bg-surface px-5 py-10 text-center text-sm text-muted">
        No incidents match the selected filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-card border border-border">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface">
            <th className="px-4 py-3 font-medium text-muted">Title</th>
            <th className="px-4 py-3 font-medium text-muted">Status</th>
            <th className="px-4 py-3 font-medium text-muted">Severity</th>
            <th className="px-4 py-3 font-medium text-muted">Assignee</th>
            <th className="px-4 py-3 font-medium text-muted">Date</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((inc) => (
            <tr
              key={inc.id}
              className="border-b border-border bg-bg last:border-0 hover:bg-surface transition-colors"
            >
              <td className="px-4 py-3 font-medium text-fg">{inc.title}</td>
              <td className="px-4 py-3">
                <span
                  className={cn(
                    "inline-block rounded-full border px-2 py-0.5 text-xs font-medium",
                    statusClass[inc.status],
                  )}
                >
                  {statusLabel[inc.status]}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={cn(
                    "inline-block rounded-full border px-2 py-0.5 text-xs font-medium",
                    severityClass[inc.severity],
                  )}
                >
                  {severityLabel[inc.severity]}
                </span>
              </td>
              <td className="px-4 py-3 text-muted">
                {getAssigneeName(inc.assigneeId)}
              </td>
              <td className="px-4 py-3 font-mono text-xs tabular-nums text-muted">
                {formatDate(inc.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
