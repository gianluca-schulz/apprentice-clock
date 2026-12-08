
"use client";

import { useEffect, useState } from "react";
import { config } from "@/lib/config";

type Status = "loading" | "ok" | "database_down" | "unreachable";

export default function Page() {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    function load() {
      fetch(`${config.backendUrl}/health`)
        .then((response) => response.json())
        .then((data) => setStatus(data.database === "up" ? "ok" : "database_down"))
        .catch(() => setStatus("unreachable"));
    }
    load();
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, []);

  return <p>{messages[status]}</p>;
}

const messages: Record<Status, string> = {
  loading: "Waiting...",
  ok: "backend and database up",
  database_down: "The database is down",
  unreachable: "No connection",
};
