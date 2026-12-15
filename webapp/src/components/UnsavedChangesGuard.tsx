"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Where the person wanted to go when we stopped them: to a link inside the app, or one step back.
type Pending = { type: "link"; href: string } | { type: "back" };

// Wraps a form. As soon as the person types something in it, leaving the page asks first:
// - reloading, closing the tab or going to another site: the browser asks itself (it shows its own
//   standard text, we cannot change it, and we cannot add buttons to it),
// - clicking a link inside the app: we ask with our own dialog,
// - the back button of the browser: we ask with our own dialog.
// Submitting the form counts as saved, so there is no question after "Save".
// It is a client component, because it remembers if something changed (useState) and listens to events in the browser.
export function UnsavedChangesGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  // True once the person chose "Leave without saving", so the back button is not stopped a second time.
  const leaving = useRef(false);

  useEffect(() => {
    if (!dirty) return;

    // Reload, closing the tab, other sites.
    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    // Links inside the app. The listener is in the capture phase, so it runs before Next.js handles the click.
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest("a");
      if (!link || link.target === "_blank") return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname + url.search === window.location.pathname + window.location.search) return;
      // Stop the click and ask. The dialog decides if we go on.
      event.preventDefault();
      event.stopPropagation();
      setPending({ type: "link", href: url.pathname + url.search + url.hash });
    }

    // The back button: we add one more history entry for this page, so going back only removes it
    // and the person stays here. Then we ask. If they want to leave, we go back one more step.
    window.history.pushState(null, "", window.location.href);
    function onPopState() {
      if (leaving.current) return;
      setPending({ type: "back" });
    }

    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [dirty]);

  function keepEditing() {
    // If the person pressed back, the extra history entry is gone: add it again.
    if (pending?.type === "back") window.history.pushState(null, "", window.location.href);
    setPending(null);
  }

  function saveReport() {
    // Sends the form like a click on its submit button. What happens then is the form's own code.
    wrapper.current?.querySelector("form")?.requestSubmit();
    setPending(null);
  }

  function leave() {
    const target = pending;
    leaving.current = true;
    setPending(null);
    if (target?.type === "link") router.push(target.href);
    if (target?.type === "back") window.history.back();
  }

  // "contents" makes the div not appear in the layout, it only catches the events of the form inside.
  return (
    <div
      ref={wrapper}
      className="contents"
      onInput={() => setDirty(true)}
      onSubmit={() => setDirty(false)}
    >
      {children}
      {/* The shadcn alert dialog: it covers the page, keeps the keyboard inside and moves the focus into it.
          Escape or a click outside count as "Keep editing". */}
      <AlertDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) keepEditing();
        }}
      >
        <AlertDialogContent size="default" className="p-6 sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">Leave this page?</AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              You have changes that are not saved yet.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="-mx-6 -mb-6 flex-col p-6 sm:flex-col sm:justify-start">
            {/* Keep editing comes first: it gets the focus, the safe choice. */}
            <AlertDialogCancel className="w-full">Keep editing</AlertDialogCancel>
            <AlertDialogAction variant="sun" className="w-full" onClick={saveReport}>
              Save report
            </AlertDialogAction>
            <AlertDialogAction variant="destructive" className="w-full" onClick={leave}>
              Leave without saving
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
