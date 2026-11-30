import Link from "next/link";
import type { Permission } from "@/features/auth";

export type NavigationItem = {
  label: string;
  href: string;
  permission?: Permission;
};

type NavigationLinksProps = {
  items: NavigationItem[];
  pathname: string;
  onNavigate?: () => void;
};

export function NavigationLinks({
  items,
  pathname,
  onNavigate,
}: NavigationLinksProps) {
  return (
    <nav aria-label="Primary navigation">
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-foreground hover:bg-surface-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
