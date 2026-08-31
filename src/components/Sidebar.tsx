"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    href: "/",
    label: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    href: "/incidents",
    label: "Incidents",
    icon: <IncidentsIcon />,
  },
  {
    href: "/team",
    label: "Team",
    icon: <TeamIcon />,
  },
  {
    href: "/settings",
    label: "Settings",
    icon: <SettingsIcon />,
  },
];

export function Sidebar({ userName }: { userName?: string | null }) {
  const pathname = usePathname();

  const userInitials = userName
    ? userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col border-r border-border bg-sidebar",
        "w-14 lg:w-56",
        "transition-[width] duration-200",
      )}
    >
      {/* Brand */}
      <div className="flex h-14 items-center gap-2 border-b border-border px-2 lg:px-4">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-btn bg-accent text-xs font-bold text-accent-fg">
          O
        </div>
        <span className="hidden lg:inline font-sans text-sm font-semibold tracking-tight text-fg">
          OpsBoard
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 px-1.5 py-3 lg:px-2">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "flex items-center gap-3 rounded-btn px-2 py-2 text-sm font-medium transition-colors lg:px-3",
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-neutral-200/60 hover:text-fg",
              )}
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                {item.icon}
              </span>
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-border px-2 py-3 lg:px-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-fg"
            title={userName ?? "User"}
          >
            {userInitials}
          </div>
          <div className="hidden min-w-0 flex-1 lg:block">
            <p className="truncate text-xs font-medium text-fg">
              {userName ?? "User"}
            </p>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-xs text-muted hover:text-fg transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ---- mini SVG icons (16×16, 1.5px stroke) ---- */

function DashboardIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="9" y="1" width="6" height="4" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" />
      <rect x="9" y="7" width="6" height="8" rx="1" />
    </svg>
  );
}

function IncidentsIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V9l2.5 1.5" />
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="5.5" cy="4.5" r="2.5" />
      <path d="M2 13c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4" />
      <circle cx="11" cy="5" r="2" />
      <path d="M9 13c0-2 1-3.5 2.5-3.5S14 11 14 13" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 1.5v1.5M8 13v1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M1.5 8H3M13 8h1.5M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06" />
    </svg>
  );
}
