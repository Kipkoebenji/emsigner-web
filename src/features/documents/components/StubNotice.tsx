"use client";

import { useEffect, useState } from "react";
import { NOTICE_EVENT } from "../actions";

export function StubNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      setVisible(true);
      if (timeout) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(() => setVisible(false), 3500);
    };

    window.addEventListener(NOTICE_EVENT, show);
    return () => {
      window.removeEventListener(NOTICE_EVENT, show);
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, []);

  return (
    <div
      aria-atomic="true"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center sm:inset-x-auto sm:right-6"
    >
      {visible && (
        <p className="rounded-md border border-foreground bg-background px-4 py-3 text-sm font-medium text-foreground shadow-lg">
          Handled by Documenso (coming soon)
        </p>
      )}
    </div>
  );
}
