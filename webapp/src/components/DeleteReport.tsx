"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/FormMessage";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type DeleteReportProps = {
  status?: "idle" | "loading";
  error?: string;
  // Called when the person confirms. The code that deletes the report is added later.
  onDelete?: () => void;
};

// The delete area of the edit screen: a button, and after a click a dialog with a confirmation.
// It is a client component, because it remembers if the dialog is open (useState).
export function DeleteReport({ status = "idle", error, onDelete }: DeleteReportProps) {
  const [open, setOpen] = useState(false);
  const loading = status === "loading";

  return (
    <>
      <Button type="button" variant="destructive" onClick={() => setOpen(true)}>
        Delete report
      </Button>
      {/* While the report is being deleted, the dialog cannot be closed. */}
      <AlertDialog open={open} onOpenChange={(next) => !loading && setOpen(next)}>
        <AlertDialogContent size="default" className="p-6 sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">Delete this report?</AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error && <FormMessage>{error}</FormMessage>}
          <AlertDialogFooter className="-mx-6 -mb-6 flex-col p-6 sm:flex-col sm:justify-start">
            {/* Cancel is first, so it gets the focus: the safe choice. */}
            <Button type="button" variant="outline" className="w-full" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" className="w-full" onClick={onDelete} disabled={loading}>
              {loading ? "Deleting..." : "Yes, delete"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
