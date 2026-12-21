"use client";
import { SignInForm } from "@/components/SignInForm";
import { signIn, ApiError } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

export function SignInContainer() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | undefined>(undefined);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    if (typeof email !== "string" || typeof password !== "string") {
      return;
    }
    setStatus("loading");
    try {
      const result = await signIn(email, password);
      localStorage.setItem("token", result.access_token);
      router.push("/app");
      form.reset();
      setStatus("idle");
    } catch (problem) {
      if (problem instanceof ApiError && problem.status === 401) {
        setError("Login failed. Email or password is wrong");
      } else if (problem instanceof ApiError) {
        setError("The site had a problem. Try again later.");
      } else if (problem instanceof z.ZodError) {
        setError("Enter a valid email address and your password.");
      } else {
        setError("Can't reach the Website.");
      }
      setStatus("idle");
    }
  }
  return <SignInForm status={status} error={error} onSubmit={handleSubmit} />;
}
