import type { ActivityItem } from "../types";
import { EmptyState } from "./EmptyState";

type ActivityFeedProps = {
  items: ActivityItem[];
};

function formatActivityDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  if (items.length === 0) {
    return <EmptyState title="No recent activity" />;
  }

  return (
    <ol className="divide-y divide-border">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
          <span
            aria-hidden="true"
            className="mt-1.5 size-2 shrink-0 rounded-full bg-foreground"
          />
          <div className="min-w-0 space-y-1">
            <p className="text-sm leading-6">{item.message}</p>
            <time
              className="text-xs text-muted"
              dateTime={item.createdAt}
            >
              {formatActivityDate(item.createdAt)}
            </time>
          </div>
        </li>
      ))}
    </ol>
  );
}
