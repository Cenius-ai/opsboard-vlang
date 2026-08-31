import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { Sidebar } from "@/components/Sidebar";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <div className="flex min-h-screen">
      <Sidebar userName={session?.user?.name} />
      <main className="min-w-0 flex-1 overflow-x-hidden px-6 py-6">
        {children}
      </main>
    </div>
  );
}
