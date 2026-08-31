import { getIncidents, type IncidentStatus, type IncidentSeverity } from "@/lib/mock-data";
import { IncidentsTable } from "@/components/IncidentsTable";
import { IncidentFilters } from "@/components/IncidentFilters";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function IncidentsPage({ searchParams }: Props) {
  const status = (searchParams.status as IncidentStatus) || undefined;
  const severity = (searchParams.severity as IncidentSeverity) || undefined;
  const page = Number(searchParams.page) || 1;

  const { incidents, total, page: currentPage, totalPages } = getIncidents({
    status,
    severity,
    page,
    limit: 8,
  });

  return (
    <div>
      <h1 className="font-sans text-xl font-semibold tracking-tight text-fg">
        Incidents
      </h1>
      <p className="mt-1 text-sm text-muted">
        {total} incident{total !== 1 ? "s" : ""} found
      </p>

      <div className="mt-4">
        <IncidentFilters currentStatus={status} currentSeverity={severity} />
      </div>

      <div className="mt-4">
        <IncidentsTable incidents={incidents} />
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between text-sm">
        <p className="text-muted">
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          {currentPage > 1 && (
            <PaginationLink
              page={currentPage - 1}
              status={status}
              severity={severity}
              label="← Previous"
            />
          )}
          {currentPage < totalPages && (
            <PaginationLink
              page={currentPage + 1}
              status={status}
              severity={severity}
              label="Next →"
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- helpers ---- */

function PaginationLink({
  page,
  status,
  severity,
  label,
}: {
  page: number;
  status?: IncidentStatus;
  severity?: IncidentSeverity;
  label: string;
}) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (severity) params.set("severity", severity);
  params.set("page", String(page));

  return (
    <a
      href={`/incidents?${params.toString()}`}
      className="rounded-btn border border-border px-3 py-1.5 text-sm font-medium text-accent hover:bg-accent/5 transition-colors"
    >
      {label}
    </a>
  );
}
