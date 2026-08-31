import type { TeamMember } from "@/lib/mock-data";

interface Props {
  member: TeamMember;
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Deterministic pastel hue from the member name. */
function avatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = ((hash % 360) + 360) % 360;
  return `oklch(70% 0.09 ${hue})`;
}

export function TeamMemberCard({ member }: Props) {
  const bg = avatarColor(member.name);

  return (
    <div className="flex items-center gap-4 rounded-card border border-border bg-surface px-5 py-4">
      {/* Avatar */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
        style={{ backgroundColor: bg }}
        aria-hidden="true"
      >
        {initials(member.name)}
      </div>

      {/* Info */}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-fg">{member.name}</p>
        <p className="text-xs text-muted">{member.role}</p>
        <p className="mt-0.5 truncate text-xs text-muted">{member.email}</p>
      </div>
    </div>
  );
}
