import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  number: number | string;
  icon: LucideIcon;
};

export function StatCard({ label, number, icon: Icon }: StatCardProps) {
  return (
    <Card className="flex items-center justify-between gap-4 p-5">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted">{label}</p>
        <p className="text-3xl font-semibold tracking-tight">{number}</p>
      </div>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border">
        <Icon aria-hidden="true" className="size-5" />
      </span>
    </Card>
  );
}
