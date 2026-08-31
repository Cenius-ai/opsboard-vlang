import { compareSync, hashSync } from "bcryptjs";

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: "admin" | "member";
}

export interface Metric {
  id: string;
  label: string;
  value: number;
  unit: string;
  changePercent: number;
  trend: "up" | "down" | "stable";
}

export type IncidentStatus = "open" | "in_progress" | "resolved";
export type IncidentSeverity = "low" | "medium" | "high" | "critical";

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  assigneeId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatarUrl: string | null;
}

/* ------------------------------------------------------------------ */
/*  Seed data (in-memory — survives for the lifetime of the process)   */
/* ------------------------------------------------------------------ */

const now = new Date("2025-07-14T09:00:00Z");

function daysAgo(n: number): Date {
  const d = new Date(now);
  d.setDate(d.getDate() - n);
  return d;
}

/* -- Users --------------------------------------------------------- */
export const users: User[] = [
  {
    id: "u-1",
    email: "cenius@cenius.ai",
    name: "Cenius",
    // bcrypt hash of "cenius", cost 10
    passwordHash:
      "$2a$10$zLojwbr81x4Gjxq.TpdHC.ofmIw9jDrz9TPAZEeB72QKjbn64QG8y",
    role: "admin",
  },
  {
    id: "u-2",
    email: "sarah@opsboard.com",
    name: "Sarah Chen",
    // bcrypt hash of "password123", cost 10
    passwordHash:
      "$2a$10$hBrHrQEd68qEr7iTpfwpO./Z5WfqODNhMagJsdEAEJP7XCJQMFIta",
    role: "admin",
  },
  {
    id: "u-3",
    email: "marcus@opsboard.com",
    name: "Marcus Webb",
    passwordHash:
      "$2a$10$hBrHrQEd68qEr7iTpfwpO./Z5WfqODNhMagJsdEAEJP7XCJQMFIta",
    role: "member",
  },
  {
    id: "u-4",
    email: "priya@opsboard.com",
    name: "Priya Kapoor",
    passwordHash:
      "$2a$10$hBrHrQEd68qEr7iTpfwpO./Z5WfqODNhMagJsdEAEJP7XCJQMFIta",
    role: "member",
  },
  {
    id: "u-5",
    email: "james@opsboard.com",
    name: "James Okonkwo",
    passwordHash:
      "$2a$10$hBrHrQEd68qEr7iTpfwpO./Z5WfqODNhMagJsdEAEJP7XCJQMFIta",
    role: "member",
  },
];

/* -- Team members -------------------------------------------------- */
export const teamMembers: TeamMember[] = [
  {
    id: "tm-1",
    name: "Cenius",
    role: "Platform Lead",
    email: "cenius@cenius.ai",
    avatarUrl: null,
  },
  {
    id: "tm-2",
    name: "Sarah Chen",
    role: "Support Team Lead",
    email: "sarah@opsboard.com",
    avatarUrl: null,
  },
  {
    id: "tm-3",
    name: "Marcus Webb",
    role: "On-Call Engineer",
    email: "marcus@opsboard.com",
    avatarUrl: null,
  },
  {
    id: "tm-4",
    name: "Priya Kapoor",
    role: "Operations Manager",
    email: "priya@opsboard.com",
    avatarUrl: null,
  },
  {
    id: "tm-5",
    name: "James Okonkwo",
    role: "Site Reliability Engineer",
    email: "james@opsboard.com",
    avatarUrl: null,
  },
  {
    id: "tm-6",
    name: "Aisha Okafor",
    role: "DevOps Engineer",
    email: "aisha@opsboard.com",
    avatarUrl: null,
  },
];

/* -- Incidents ----------------------------------------------------- */
export const incidents: Incident[] = [
  {
    id: "inc-1",
    title: "Database connection pool exhaustion on primary",
    description:
      "Connection pool saturated under peak load; queries queued beyond 30 s threshold.",
    status: "open",
    severity: "critical",
    assigneeId: "tm-3",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: "inc-2",
    title: "Payment processing latency spike",
    description:
      "P95 latency on /checkout rose from 220 ms to 1 800 ms after 14:30 UTC.",
    status: "in_progress",
    severity: "high",
    assigneeId: "tm-2",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
  },
  {
    id: "inc-3",
    title: "CDN cache-hit ratio dropped below 85 %",
    description:
      "Cache-hit ratio fell from 94 % to 82 % after last config push; investigating stale TTLs.",
    status: "open",
    severity: "medium",
    assigneeId: "tm-5",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  {
    id: "inc-4",
    title: "SSL certificate expiring in 7 days",
    description:
      "Wildcard cert for *.opsboard.com expires 2025-07-21; renewal ticket filed.",
    status: "open",
    severity: "high",
    assigneeId: "tm-6",
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: "inc-5",
    title: "Disk space warning on prod-eu-3",
    description:
      "Root volume at 87 %; log rotation delayed by stuck cron. Cleanup in progress.",
    status: "resolved",
    severity: "medium",
    assigneeId: "tm-1",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(4),
  },
  {
    id: "inc-6",
    title: "Memory leak in auth service",
    description:
      "Resident set grows ~40 MB/h under sustained login traffic; heap dump captured.",
    status: "in_progress",
    severity: "critical",
    assigneeId: "tm-3",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(0),
  },
  {
    id: "inc-7",
    title: "Slow query on user search endpoint",
    description:
      "Full-table scan on users table when searching by partial email; missing index.",
    status: "open",
    severity: "low",
    assigneeId: "tm-5",
    createdAt: daysAgo(10),
    updatedAt: daysAgo(9),
  },
  {
    id: "inc-8",
    title: "API rate limiting too aggressive on free tier",
    description:
      "Legitimate burst traffic hitting 429s; rate-limit window tuned too narrowly.",
    status: "in_progress",
    severity: "medium",
    assigneeId: "tm-4",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
  },
  {
    id: "inc-9",
    title: "Load balancer health checks failing on us-west-2",
    description:
      "Three consecutive health-check failures triggered instance drain; root cause is a kernel panic on the host.",
    status: "resolved",
    severity: "critical",
    assigneeId: "tm-6",
    createdAt: daysAgo(14),
    updatedAt: daysAgo(12),
  },
  {
    id: "inc-10",
    title: "Email delivery delays for transactional messages",
    description:
      "Password-reset and magic-link emails delayed by up to 8 min; upstream SMTP relay queue backed up.",
    status: "open",
    severity: "medium",
    assigneeId: "tm-2",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(5),
  },
  {
    id: "inc-11",
    title: "Kubernetes pod evictions in staging",
    description:
      "Memory requests oversubscribed on node pool; five pods evicted in last hour.",
    status: "in_progress",
    severity: "high",
    assigneeId: "tm-5",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: "inc-12",
    title: "Redis memory fragmentation ratio above 2.0",
    description:
      "Frag ratio spiked after key eviction batch; `activedefrag` enabled as mitigation.",
    status: "resolved",
    severity: "low",
    assigneeId: "tm-3",
    createdAt: daysAgo(11),
    updatedAt: daysAgo(9),
  },
  {
    id: "inc-13",
    title: "Webhook delivery timeout spike",
    description:
      "Outbound webhook P99 timeout jumped from 2 s to 11 s; downstream partner endpoint degraded.",
    status: "open",
    severity: "medium",
    assigneeId: "tm-4",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(2),
  },
  {
    id: "inc-14",
    title: "DNS resolution intermittent for internal services",
    description:
      "CoreDNS returning NXDOMAIN ~2 % of requests; investigating upstream resolver config drift.",
    status: "open",
    severity: "high",
    assigneeId: "tm-6",
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: "inc-15",
    title: "GraphQL query complexity abuse vector",
    description:
      "Deeply nested introspection query caused resolver timeout; depth-limit rule deployed.",
    status: "resolved",
    severity: "medium",
    assigneeId: "tm-1",
    createdAt: daysAgo(16),
    updatedAt: daysAgo(15),
  },
  {
    id: "inc-16",
    title: "Cron job backlog on nightly billing run",
    description:
      "Billing reconciliation missed SLA by 45 min; dead-letter queue had unprocessed invoices from upstream.",
    status: "in_progress",
    severity: "high",
    assigneeId: "tm-4",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
  },
  {
    id: "inc-17",
    title: "Mobile app crash on image upload > 8 MB",
    description:
      "Client-side OOM on large uploads; no progressive resizing before upload. Fixed in v4.7.1.",
    status: "resolved",
    severity: "low",
    assigneeId: null,
    createdAt: daysAgo(20),
    updatedAt: daysAgo(18),
  },
  {
    id: "inc-18",
    title: "TLS 1.0 fallback still accepted on edge",
    description:
      "Legacy TLS 1.0 negotiation allowed by one edge node after CDN config rollback; re-disabled.",
    status: "resolved",
    severity: "high",
    assigneeId: "tm-6",
    createdAt: daysAgo(22),
    updatedAt: daysAgo(21),
  },
];

/* -- Metrics ------------------------------------------------------- */
export const metrics: Metric[] = [
  {
    id: "met-1",
    label: "Active Incidents",
    value: 7,
    unit: "",
    changePercent: 12,
    trend: "up",
  },
  {
    id: "met-2",
    label: "Mean Time to Resolve",
    value: 4.2,
    unit: "hrs",
    changePercent: 8,
    trend: "down",
  },
  {
    id: "met-3",
    label: "System Health",
    value: 99.7,
    unit: "%",
    changePercent: 0.2,
    trend: "up",
  },
  {
    id: "met-4",
    label: "Open Alerts",
    value: 3,
    unit: "",
    changePercent: 25,
    trend: "down",
  },
];

/* ------------------------------------------------------------------ */
/*  Accessors (the public API of this module)                         */
/* ------------------------------------------------------------------ */

export function getMetrics(): Metric[] {
  return metrics;
}

export function getIncidents(filters?: {
  status?: IncidentStatus;
  severity?: IncidentSeverity;
  page?: number;
  limit?: number;
}): { incidents: Incident[]; total: number; page: number; totalPages: number } {
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 8;

  let filtered = [...incidents];

  if (filters?.status) {
    filtered = filtered.filter((i) => i.status === filters.status);
  }
  if (filters?.severity) {
    filtered = filtered.filter((i) => i.severity === filters.severity);
  }

  // Newest first
  filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    incidents: filtered.slice(start, start + limit),
    total,
    page,
    totalPages,
  };
}

export function getTeamMembers(): TeamMember[] {
  return teamMembers;
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function updateUserPassword(
  userId: string,
  newPasswordHash: string,
): boolean {
  const user = users.find((u) => u.id === userId);
  if (!user) return false;
  user.passwordHash = newPasswordHash;
  return true;
}
