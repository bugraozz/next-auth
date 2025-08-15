"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <button className="rounded-md px-4 py-2 border">Loading…</button>;
  }

  if (!session) {
    return (
      <button onClick={() => signIn("auth0")} className="rounded-md px-4 py-2 border">
        Sign in with Auth0
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm opacity-80">
        {session.user?.email} ({session.user?.role})
      </span>
      <button onClick={() => signOut()} className="rounded-md px-4 py-2 border">
        Sign out
      </button>
    </div>
  );
}
