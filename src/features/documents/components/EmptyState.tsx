import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border p-6 text-center">
      <h3 className="font-semibold">{title}</h3>
      {description && (
        <p className="max-w-lg text-sm leading-6 text-muted">{description}</p>
      )}
      {action}
    </div>
  );
}
