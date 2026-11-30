export function FullPageSkeleton() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground"
      aria-busy="true"
      role="status"
      aria-label="Loading account"
    >
      <div className="w-full max-w-5xl space-y-6">
        <div className="h-8 w-48 animate-pulse rounded-md bg-surface-muted motion-reduce:animate-none" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-28 animate-pulse rounded-lg border border-border bg-surface-muted motion-reduce:animate-none" />
          <div className="h-28 animate-pulse rounded-lg border border-border bg-surface-muted motion-reduce:animate-none" />
          <div className="h-28 animate-pulse rounded-lg border border-border bg-surface-muted motion-reduce:animate-none" />
        </div>
        <div className="h-56 animate-pulse rounded-lg border border-border bg-surface-muted motion-reduce:animate-none" />
      </div>
      <span className="sr-only">Loading your account...</span>
    </main>
  );
}
