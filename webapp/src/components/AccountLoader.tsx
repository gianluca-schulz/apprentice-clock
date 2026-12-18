"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AccountDetails } from "@/components/AccountDetails";
import { PageSkeleton } from "@/components/PageSkeleton";
import { getMe } from "@/lib/api";
import type { User } from "@/lib/api";

type State =
  | { status: "loading" }
  | { status: "ready"; user: User }
  | { status: "failed" };

// Loads the signed-in user (GET /auth/me) and gives it to the look of the account screen.
// The same pattern as Greeting and use-reports.ts.
export function AccountLoader() {
  const router = useRouter();
  const [state, setState] = useState<State>({ status: "loading" });

  // TODO (Gianluca): write the sign-out here, the same two steps as in the app bar:
  // remove the token from localStorage, then send the user to /login.
  function handleSignOut() {}

  useEffect(() => {
    async function load() {
      try {
        const user = await getMe();
        setState({ status: "ready", user });
      } catch {
        setState({ status: "failed" });
      }
    }
    load();
  }, []);

  if (state.status === "loading") {
    return <PageSkeleton />;
  }
  const logOutProps = { onClick: handleSignOut };
  if (state.status === "failed") {
    return (
      <AccountDetails
        user={null}
        error="Could not load your account. Try again later."
        logOutProps={logOutProps}
      />
    );
  }
  return <AccountDetails user={state.user} logOutProps={logOutProps} />;
}
