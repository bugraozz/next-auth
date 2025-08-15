import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <pre className="p-4 border rounded-xl bg-gray-150 overflow-auto">
        {JSON.stringify(session, null, 2)}
      </pre>
    </main>
  );
}
