"use client";
import { getMe } from "@/lib/api";
import { useState, useEffect } from "react";

export function Greeting() {
  const [firstName, setFirstName] = useState<string | undefined>(undefined);
  useEffect(() => {
    async function load() {
      try {
        const user = await getMe();
        setFirstName(user.first_name);
      } catch {
        // keep the neutral text
      }
    }
    load();
  }, []);

  return <p>{firstName ? `Welcome, ${firstName}!` : "Welcome"}</p>;
}