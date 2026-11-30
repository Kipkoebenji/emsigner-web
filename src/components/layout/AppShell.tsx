"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { can, type User, type UserRole } from "@/features/auth";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import type { NavigationItem } from "./NavigationLinks";
import { Topbar } from "./Topbar";

type AppShellProps = {
  children: ReactNode;
  user: User & { role: UserRole };
};

const NAVIGATION_ITEMS = [
  { label: "Dashboard", href: "/dashboard" },
  {
    label: "Documents",
    href: "/documents",
    permission: "documents:view",
  },
  { label: "Users", href: "/users", permission: "users:manage" },
] satisfies NavigationItem[];

export function AppShell({ children, user }: AppShellProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleNavigation = NAVIGATION_ITEMS.filter(
    (item) => item.permission === undefined || can(user.role, item.permission),
  );

  const closeMobileNav = () => {
    document
      .querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')
      ?.focus();
    setMobileNavOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-3 focus:text-background focus:outline-none focus:ring-2 focus:ring-ring/50"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen bg-background text-foreground">
        <Sidebar items={visibleNavigation} pathname={pathname} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar
            user={user}
            mobileNavOpen={mobileNavOpen}
            onMenuClick={() => setMobileNavOpen((isOpen) => !isOpen)}
          />
          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 flex-1 p-4 focus:outline-none sm:p-6 lg:p-8"
          >
            {children}
          </main>
        </div>
        <MobileNav
          open={mobileNavOpen}
          items={visibleNavigation}
          pathname={pathname}
          onClose={closeMobileNav}
        />
      </div>
    </>
  );
}
