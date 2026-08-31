import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { ProfileForm } from "@/components/ProfileForm";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <div>
      <h1 className="font-sans text-xl font-semibold tracking-tight text-fg">
        Settings
      </h1>
      <p className="mt-1 text-sm text-muted">
        Manage your profile and security preferences
      </p>

      <div className="mt-6 max-w-lg">
        <ProfileForm
          name={user?.name ?? ""}
          email={user?.email ?? ""}
          userId={(user as { id?: string })?.id ?? ""}
        />
      </div>
    </div>
  );
}
