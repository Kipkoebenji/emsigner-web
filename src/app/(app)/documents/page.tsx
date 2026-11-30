import { RequirePermission } from "@/components/RequirePermission";
import { Card } from "@/components/ui/card";

export default function DocumentsPage() {
  return (
    <RequirePermission permission="documents:view">
      <section className="mx-auto w-full max-w-7xl space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted">Workspace</p>
          <h1 className="text-3xl font-semibold tracking-tight">Documents</h1>
        </div>
        <Card className="p-6">
          {/* TODO: Add document listing and actions. */}
          <p className="text-sm leading-6 text-muted">
            Your documents will appear here.
          </p>
        </Card>
      </section>
    </RequirePermission>
  );
}
