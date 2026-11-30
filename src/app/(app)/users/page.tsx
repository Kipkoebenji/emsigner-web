import { RequirePermission } from "@/components/RequirePermission";
import { Card } from "@/components/ui/card";

export default function UsersPage() {
  return (
    <RequirePermission permission="users:manage">
      <section className="mx-auto w-full max-w-7xl space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Administration</p>
          <h1 className="text-3xl font-semibold tracking-tight">Users</h1>
        </div>
        <Card className="p-6">
          {/* TODO: Add user approval and role management workflows. */}
          <p className="text-sm leading-6 text-muted">
            User approval and role management will appear here.
          </p>
        </Card>
      </section>
    </RequirePermission>
  );
}