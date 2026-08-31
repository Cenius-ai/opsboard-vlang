import { getTeamMembers } from "@/lib/mock-data";
import { TeamMemberCard } from "@/components/TeamMemberCard";

export default function TeamPage() {
  const members = getTeamMembers();

  return (
    <div>
      <h1 className="font-sans text-xl font-semibold tracking-tight text-fg">
        Team
      </h1>
      <p className="mt-1 text-sm text-muted">
        {members.length} members on the operations team
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {members.map((m) => (
          <TeamMemberCard key={m.id} member={m} />
        ))}
      </div>
    </div>
  );
}
