import { CircleCheck, Clock3, FileSignature } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  { label: "Pending", value: 0, icon: Clock3, filled: true },
  { label: "Signed", value: 0, icon: FileSignature, filled: false },
  { label: "Completed", value: 0, icon: CircleCheck, filled: false },
];

export function MemberDashboard() {
  // TODO: Replace placeholder statistics and empty-state copy with dashboard data.
  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted">Dashboard</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Member dashboard
        </h1>
        <p className="text-sm leading-6 text-muted">
          Keep track of documents that need your attention.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, filled }) => (
          <Card key={label} className="space-y-5 p-5">
            <span
              className={`inline-flex min-h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium ${
                filled
                  ? "border border-foreground bg-foreground text-background"
                  : "border border-border bg-background text-foreground"
              }`}
            >
              <Icon aria-hidden="true" className="size-3.5" />
              {label}
            </span>
            <p className="text-3xl font-semibold tracking-tight">{value}</p>
          </Card>
        ))}
      </div>

      <Card className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full border border-border">
          <FileSignature aria-hidden="true" className="size-5" />
        </span>
        <div className="max-w-xl space-y-2">
          <h2 className="text-lg font-semibold">Your documents will appear here</h2>
          <p className="text-sm leading-6 text-muted">
            Documents awaiting your signature and recently signed documents
            will appear here.
          </p>
        </div>
      </Card>
    </section>
  );
}
