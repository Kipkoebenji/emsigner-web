"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLogout, useSession } from "@/features/auth";

export default function DashboardPage() {
  const router = useRouter();
  const { data: user, isPending } = useSession();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => router.replace("/login"),
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section className="w-full max-w-md rounded-lg border border-border p-6 sm:p-8">
        <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em]">
          {isPending ? "Loading..." : `Welcome, ${user?.fullName ?? ""}`}
        </h1>
        <Button
          type="button"
          className="mt-6 w-full"
          disabled={logoutMutation.isPending}
          loading={logoutMutation.isPending}
          onClick={handleLogout}
        >
          {logoutMutation.isPending ? "Logging out..." : "Log out"}
        </Button>
      </section>
    </main>
  );
}
