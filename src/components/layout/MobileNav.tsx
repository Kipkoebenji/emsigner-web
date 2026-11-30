"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { NavigationLinks, type NavigationItem } from "./NavigationLinks";

type MobileNavProps = {
  open: boolean;
  items: NavigationItem[];
  pathname: string;
  onClose: () => void;
};

export function MobileNav({
  open,
  items,
  pathname,
  onClose,
}: MobileNavProps) {
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) {
      drawerRef.current
        ?.querySelector<HTMLButtonElement>("[data-close-navigation]")
        ?.focus();
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const focusableElements =
      drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled)',
      );
    const firstElement = focusableElements?.[0];
    const lastElement = focusableElements?.[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close navigation"
        className="absolute inset-0 cursor-default bg-foreground/50"
        onClick={onClose}
      />
      <aside
        id="mobile-navigation"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-title"
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 left-0 flex w-[min(18rem,calc(100vw-2rem))] flex-col border-r border-border bg-background px-4 py-5 shadow-xl"
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          <h2
            id="mobile-navigation-title"
            className="text-lg font-semibold tracking-tight"
          >
            KTDA Emsigner
          </h2>
          <Button
            type="button"
            variant="ghost"
            className="size-11 shrink-0 p-0"
            aria-label="Close navigation"
            data-close-navigation
            onClick={onClose}
          >
            <X aria-hidden="true" className="size-5" />
          </Button>
        </div>
        <NavigationLinks
          items={items}
          pathname={pathname}
          onNavigate={onClose}
        />
      </aside>
    </div>
  );
}
