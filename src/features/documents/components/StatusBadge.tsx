import { Check, CheckCheck, Clock3 } from "lucide-react";
import type { DocumentStatus } from "../types";

const STATUS_CONTENT = {
  PENDING: {
    label: "Pending",
    icon: Clock3,
    className: "border border-foreground bg-background text-foreground",
  },
  SIGNED: {
    label: "Signed",
    icon: Check,
    className: "border border-foreground bg-foreground text-background",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCheck,
    className: "border border-foreground bg-foreground text-background",
  },
} satisfies Record<
  DocumentStatus,
  { label: string; icon: typeof Clock3; className: string }
>;

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const { label, icon: Icon, className } = STATUS_CONTENT[status];

  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium ${className}`}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {label}
    </span>
  );
}
