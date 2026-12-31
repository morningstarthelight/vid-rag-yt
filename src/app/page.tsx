import { headers } from "next/headers";
import Image from "next/image";
import { Suspense } from "react";

import { SignInButton, SignOutButton } from "@/components/auth-buttons";
import { auth } from "@/lib/auth";

async function AuthSection() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return (
      <>
        <p className="text-zinc-600 dark:text-zinc-400">Sign in to continue.</p>
        <SignInButton />
      </>
    );
  }

  return (
    <>
      {session.user.image ? (
        <Image
          src={session.user.image}
          alt={session.user.name}
          width={96}
          height={96}
          className="rounded-full"
        />
      ) : null}
      <p className="text-lg">
        Signed in as <span className="font-semibold">{session.user.name}</span>
      </p>
      <SignOutButton />
    </>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">vid-rag-yt</h1>
      <Suspense
        fallback={<p className="text-zinc-600 dark:text-zinc-400">Loading…</p>}
      >
        <AuthSection />
      </Suspense>
    </main>
  );
}
