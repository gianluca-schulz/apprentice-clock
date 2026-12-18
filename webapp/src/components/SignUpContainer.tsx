"use client";
import { SignUpForm } from "@/components/SignUpForm";
import { signUp, ApiError } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";

// The sign-up counterpart of SignInContainer. Same pattern: it holds the state,
// reads the form, calls the api helper and handles the three kinds of failure.
// What is new: four fields, one error text per field (fieldErrors), and a check
// of the backend's rules (RegisterRequest) before anything is sent.
export function SignUpContainer() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | undefined>(undefined);
  const [fieldErrors, setFieldErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  }>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(undefined);
    setFieldErrors({});
    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const password = formData.get("password");
    if (
      typeof firstName !== "string" ||
      typeof lastName !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return;
    }

    // The backend's rules, checked first so the user sees what is wrong at once:
    // names 1 to 32 characters (spaces at the ends do not count), password 8 to 32.
    const problems: typeof fieldErrors = {};
    if (firstName.trim().length < 1 || firstName.trim().length > 32) {
      problems.firstName = "Enter a first name with up to 32 characters.";
    }
    if (lastName.trim().length < 1 || lastName.trim().length > 32) {
      problems.lastName = "Enter a last name with up to 32 characters.";
    }
    if (password.length < 8 || password.length > 32) {
      problems.password = "The password needs 8 to 32 characters.";
    }
    if (Object.keys(problems).length > 0) {
      setFieldErrors(problems);
      return;
    }

    setStatus("loading");
    try {
      const result = await signUp(firstName, lastName, email, password);
      localStorage.setItem("token", result.access_token);
      router.push("/app");
      // Next.js keeps this page in memory after we leave it, so clear it for the next visitor.
      form.reset();
      setStatus("idle");
    } catch (problem) {
      if (problem instanceof ApiError && problem.status === 409) {
        setFieldErrors({ email: "This email is already registered. Try to log in." });
      } else if (problem instanceof ApiError && problem.status === 422) {
        setError("Some of your data is not valid. Check the fields and try again.");
      } else if (problem instanceof ApiError) {
        setError("The site had a problem. Try again later.");
      } else {
        setError("Can't reach the Website.");
      }

      setStatus("idle");
    }
  }

  return (
    <SignUpForm
      status={status}
      error={error}
      fieldErrors={fieldErrors}
      onSubmit={handleSubmit}
    />
  );
}
