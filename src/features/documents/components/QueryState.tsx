import { Card } from "@/components/ui/card";

export function LoadingState({ label }: { label: string }) {
  return (
    <div aria-label={label} aria-live="polite" role="status">
      <Card className="space-y-3 p-5">
        <div className="h-4 w-1/3 animate-pulse rounded bg-disabled" />
        <div className="h-8 w-1/2 animate-pulse rounded bg-disabled" />
      </Card>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <p
      aria-live="assertive"
      className="rounded-md border border-foreground p-4 text-sm"
      role="alert"
    >
      {message}
    </p>
  );
}
