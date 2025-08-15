import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Admin() {
  const session = await getServerSession(authOptions);
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-2xl font-semibold mb-4">Admin Panel</h1>
      <p className="mb-6">Only users with role <code>admin</code> can see this page.</p>
      <pre className="p-4 border rounded-xl bg-gray-50 overflow-auto">
        {JSON.stringify(session, null, 2)}
      </pre>
    </main>
  );
}
