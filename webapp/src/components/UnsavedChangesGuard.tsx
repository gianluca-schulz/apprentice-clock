"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

const MESSAGE = "You are leaving this site without saving the changes you made.";

// Wraps a form. As soon as the person types something in it, leaving the page asks first:
// - reloading, closing the tab or going to another site: the browser asks itself (it shows its own
//   standard text, we cannot change it),
// - clicking a link inside the app: we ask with our message,
// - the back button of the browser: we ask with our message.
// Submitting the form counts as saved, so there is no question after "Save".
// It is a client component, because it remembers if something changed (useState) and listens to events in the browser.
export function UnsavedChangesGuard({ children }: { children: ReactNode }) {
  const [dirty, setDirty] = useState(false);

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
      if (!window.confirm(MESSAGE)) {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    // The back button: we add one more history entry for this page, so going back only removes it
    // and the person stays here. Then we ask. If they want to leave, we go back one more step.
    window.history.pushState(null, "", window.location.href);
    function onPopState() {
      if (window.confirm(MESSAGE)) {
        window.removeEventListener("popstate", onPopState);
        window.history.back();
      } else {
        window.history.pushState(null, "", window.location.href);
      }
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

  // "contents" makes the div not appear in the layout, it only catches the events of the form inside.
  return (
    <div
      className="contents"
      onInput={() => setDirty(true)}
      onSubmit={() => setDirty(false)}
    >
      {children}
    </div>
  );
}
