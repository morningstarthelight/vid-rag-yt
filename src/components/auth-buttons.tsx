"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { signIn, signOut } from "@/lib/auth-client";

export function SignInButton() {
  const [isPending, setIsPending] = useState(false);

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={async () => {
        setIsPending(true);
        await signIn.social({ provider: "github", callbackURL: "/" });
        setIsPending(false);
      }}
      className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background transition-colors hover:opacity-85 disabled:opacity-50"
    >
      {isPending ? "Redirecting to GitHub…" : "Sign in with GitHub"}
    </button>
  );
}

export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={async () => {
        setIsPending(true);
        await signOut();
        router.refresh();
        setIsPending(false);
      }}
      className="flex h-12 items-center justify-center rounded-full border border-solid border-black/[.12] px-6 font-medium transition-colors hover:bg-black/[.04] disabled:opacity-50 dark:border-white/[.18] dark:hover:bg-white/[.06]"
    >
      {isPending ? "Signing out…" : "Sign out"}
    </button>
  );
}
