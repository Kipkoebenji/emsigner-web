"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullPageSkeleton } from "@/components/layout/FullPageSkeleton";
import { useLogout, useSession } from "@/features/auth";

export default function PendingPage() {
  const router = useRouter();
  const {
    data: user,
    isError,
    isPending,
  } = useSession({ refetchInterval: 30_000 });
  const logoutMutation = useLogout();

  useEffect(() => {
    if (isPending) {
      return;
    }

    if (isError || !user) {
      router.replace("/login");
    } else if (user.role !== null) {
      router.replace("/dashboard");
    }
  }, [isError, isPending, router, user]);

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => router.replace("/login"),
    });
  };

  if (isPending || isError || !user || user.role !== null) {
    return <FullPageSkeleton />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <Card className="w-full max-w-lg space-y-6 p-6 sm:p-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            Your account is awaiting approval.
          </h1>
          <p className="text-sm leading-6 text-muted sm:text-base">
            The chairperson will assign your role.
          </p>
        </div>
        <div className="space-y-2 border-t border-border pt-5">
          <p className="text-sm font-medium">Account email</p>
          <p className="break-all text-sm text-muted">{user.email}</p>
        </div>
        <Button
          type="button"
          variant="secondary"
          className="w-full sm:w-auto"
          loading={logoutMutation.isPending}
          onClick={handleLogout}
        >
          {logoutMutation.isPending ? "Logging out..." : "Log out"}
        </Button>
      </Card>
    </main>
  );
}
