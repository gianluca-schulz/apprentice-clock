"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMe, ApiError } from "@/lib/api";
import type { ReactNode } from "react"

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "allowed" | "failed">("checking");

  useEffect(() => {
    async function check() {
      try {
        await getMe();
        setStatus("allowed");
      } catch (problem) {
        if (problem instanceof ApiError && problem.status === 401) {
          localStorage.removeItem("token");
          router.replace("/login");
        } else {
          setStatus("failed");
        }
      }
    }
    check();
  }, [router]);

  if (status === "checking") {
    return <p>Checking permission...</p>;
  }
  if (status === "failed") {
    return <p>Something went wrong. Try again later.</p>;
  }
  return <>{children}</>;
}
