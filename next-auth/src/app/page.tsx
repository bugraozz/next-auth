
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import AuthButton from "@/components/AuthButton";
import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }
  return (
    <main className="min-h-screen grid place-items-center">
      <div className="p-8 rounded-2xl border max-w-md w-full grid gap-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold">Welcome</h1>
          <p className="opacity-80 text-sm">
            Sign in with Auth0 to access the protected pages.
          </p>
        </div>
        <AuthButton />
        <div className="text-sm opacity-80 grid gap-1">
          <p>Protected: <code>/dashboard</code></p>
          <p>Admin only: <code>/admin</code></p>
        </div>
      </div>
    </main>
  );
}
