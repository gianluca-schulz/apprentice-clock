"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/Button";
import { FormMessage } from "@/components/FormMessage";

type DeleteReportProps = {
  status?: "idle" | "loading";
  error?: string;
  // Called when the person confirms. The code that deletes the report is added later.
  onDelete?: () => void;
};

// The delete area of the edit screen: a button, and after a click a question with a confirmation.
// It is a client component, because it remembers if the question is open (useState).
export function DeleteReport({ status = "idle", error, onDelete }: DeleteReportProps) {
  const [confirming, setConfirming] = useState(false);
  const deleteButton = useRef<HTMLButtonElement>(null);
  const loading = status === "loading";

  function cancel() {
    setConfirming(false);
    // The "Delete report" button is created again, so focus it after React has drawn it.
    setTimeout(() => deleteButton.current?.focus(), 0);
  }

  if (!confirming) {
    return (
      <Button ref={deleteButton} variant="danger" onClick={() => setConfirming(true)}>
        Delete report
      </Button>
    );
  }

  return (
    <div role="group" aria-label="Confirm delete" className="grid gap-4">
      {error && <FormMessage>{error}</FormMessage>}
      <p className="font-semibold">Delete this report? This cannot be undone.</p>
      <div className="flex flex-wrap gap-3">
        <Button variant="danger" onClick={onDelete} disabled={loading}>
          {loading ? "Deleting..." : "Yes, delete"}
        </Button>
        {/* Cancel is focused first: the safe choice. */}
        <Button variant="secondary" onClick={cancel} disabled={loading} autoFocus>
          Cancel
        </Button>
      </div>
    </div>
  );
}
