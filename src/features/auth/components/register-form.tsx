"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "../hooks/use-register";
import { registerFormSchema, type RegisterFormValues } from "../schemas";

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-foreground"
    >
      <svg
        aria-hidden="true"
        className="size-4 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
      >
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" />
        <path
          d="M10 6.5v4M10 13.5h.01"
          stroke="currentColor"
          strokeLinecap="round"
        />
      </svg>
      {message}
    </p>
  );
}

function PasswordToggle({
  visible,
  onClick,
  label,
}: {
  visible: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
      aria-pressed={visible}
      className="absolute inset-y-0 right-0 inline-flex min-w-14 items-center justify-center gap-1.5 rounded-r-md px-3 text-xs font-medium text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/20"
    >
      <svg
        aria-hidden="true"
        className="size-4"
        viewBox="0 0 20 20"
        fill="none"
      >
        {visible ? (
          <>
            <path
              d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5Z"
              stroke="currentColor"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="10" r="2" stroke="currentColor" />
          </>
        ) : (
          <path
            d="M3 3l14 14M8.6 5.2A8.4 8.4 0 0 1 10 5c4.8 0 7.5 5 7.5 5a12 12 0 0 1-2.2 2.8M5.2 6.5A13.2 13.2 0 0 0 2.5 10s2.7 5 7.5 5c.8 0 1.5-.2 2.2-.4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      {visible ? "Hide" : "Show"}
    </button>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
  });

  const onSubmit = (values: RegisterFormValues) => {
    registerMutation.reset();
    registerMutation.mutate(
      {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        password: values.password,
      },
      {
        onSuccess: () => router.replace("/dashboard"),
        onError: (error) => {
          for (const field of [
            "fullName",
            "email",
            "phone",
            "password",
            "confirmPassword",
          ] as const) {
            const message = error.fieldErrors?.[field];
            if (message) {
              setError(field, { type: "server", message });
            }
          }
        },
      },
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground sm:py-14">
      <div className="w-full max-w-md">
        <header className="mb-7 text-center">
          <Link
            href="/"
            aria-label="Emsigner home"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="flex size-8 items-center justify-center rounded-md bg-foreground text-sm font-bold text-background">
              E
            </span>
            Emsigner
          </Link>
        </header>

        <Card className="card-fade-in p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em]">
              Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Set up your account to start signing and sharing documents.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            <div>
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                placeholder="John Doe"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "fullName-error" : undefined
                }
              />
              {errors.fullName?.message && (
                <FieldError
                  id="fullName-error"
                  message={errors.fullName.message}
                />
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                placeholder="john@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email?.message && (
                <FieldError id="email-error" message={errors.email.message} />
              )}
            </div>

            <div>
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                {...register("phone")}
                placeholder="+254712345678"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone?.message && (
                <FieldError id="phone-error" message={errors.phone.message} />
              )}
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  {...register("password")}
                  placeholder="Enter your password"
                  className="pr-20"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                />
                <PasswordToggle
                  visible={showPassword}
                  onClick={() => setShowPassword((previous) => !previous)}
                  label="password"
                />
              </div>
              {errors.password?.message && (
                <FieldError
                  id="password-error"
                  message={errors.password.message}
                />
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  placeholder="Confirm your password"
                  className="pr-20"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirmPassword-error"
                      : undefined
                  }
                />
                <PasswordToggle
                  visible={showConfirmPassword}
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  label="confirm password"
                />
              </div>
              {errors.confirmPassword?.message && (
                <FieldError
                  id="confirmPassword-error"
                  message={errors.confirmPassword.message}
                />
              )}
            </div>

            {registerMutation.error && (
              <p
                role="alert"
                className="rounded-md border border-foreground px-3 py-2 text-sm font-semibold text-foreground"
              >
                {registerMutation.error.message}
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={registerMutation.isPending}
              loading={registerMutation.isPending}
            >
              {registerMutation.isPending
                ? "Creating account..."
                : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
            >
              Log in
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}
