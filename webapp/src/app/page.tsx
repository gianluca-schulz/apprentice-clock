"use client";

import { useEffect, useState } from "react";
import { config } from "@/lib/config";

export default function Page() {
  const [text, setText] = useState("loading...");

  useEffect(() => {
    fetch(`${config.backendUrl}/health`)
      .then((response) => response.json())
      .then((data) => setText(JSON.stringify(data)));
  }, []);

  return <p>{text}</p>;
}