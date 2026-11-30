import {
  CircleCheck,
  Clock3,
  FileSignature,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const stats = [
  { label: "Pending", value: 0, icon: Clock3, filled: true },
  { label: "Signed", value: 0, icon: FileSignature, filled: false },
  { label: "Completed", value: 0, icon: CircleCheck, filled: false },
];

export function ChairpersonDashboard() {
  // TODO: Replace placeholder statistics and empty-state copy with dashboard data.
  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Dashboard</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Chairperson dashboard
          </h1>
          <p className="text-sm leading-6 text-muted">
            Review your organization&apos;s users and documents.
          </p>
        </div>
        <Button type="button" disabled title="Document upload is coming soon">
          Upload document
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, filled }) => (
          <Card key={label} className="space-y-5 p-5">
            <div className="flex items-center justify-between gap-3">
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
            </div>
            <p className="text-3xl font-semibold tracking-tight">{value}</p>
          </Card>
        ))}
      </div>

      <Card className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full border border-border">
          <UsersRound aria-hidden="true" className="size-5" />
        </span>
        <div className="max-w-xl space-y-2">
          <h2 className="text-lg font-semibold">Your overview will appear here</h2>
          <p className="text-sm leading-6 text-muted">
            Pending users to approve and recent documents will appear here.
          </p>
        </div>
      </Card>
    </section>
  );
}
