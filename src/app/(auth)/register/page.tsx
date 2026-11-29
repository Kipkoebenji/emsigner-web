"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/features/auth/hooks/use-register";
import type { FormErrors, RegisterFormData } from "@/features/auth/types";
import { validateField, validateForm } from "@/features/auth/utils";

const initialForm: RegisterFormData = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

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
        <path d="M10 6.5v4M10 13.5h.01" stroke="currentColor" strokeLinecap="round" />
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
          <>
            <path
              d="M3 3l14 14M8.6 5.2A8.4 8.4 0 0 1 10 5c4.8 0 7.5 5 7.5 5a12 12 0 0 1-2.2 2.8M5.2 6.5A13.2 13.2 0 0 0 2.5 10s2.7 5 7.5 5c.8 0 1.5-.2 2.2-.4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
      {visible ? "Hide" : "Show"}
    </button>
  );
}

export default function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [form, setForm] = useState<RegisterFormData>(initialForm);

  const [errors, setErrors] = useState<FormErrors>({});

  const [touched, setTouched] = useState<
    Partial<Record<keyof RegisterFormData, boolean>>
  >({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const serverError =
    registerMutation.error?.response?.data?.message ??
    (registerMutation.error ? "Registration failed. Please try again." : "");

  const handleChange = (
    field: keyof RegisterFormData,
    value: string
  ) => {
    const updatedForm = {
      ...form,
      [field]: value,
    };

    setForm(updatedForm);

    // Validate immediately after the field has been touched.
    if (touched[field]) {
      const error = validateField(field, value, updatedForm);

      setErrors((previous) => ({
        ...previous,
        [field]: error || undefined,
      }));
    }

    // Password changes can make confirmPassword invalid.
    if (field === "password" && touched.confirmPassword) {
      const confirmPasswordError = validateField(
        "confirmPassword",
        updatedForm.confirmPassword,
        updatedForm
      );

      setErrors((previous) => ({
        ...previous,
        confirmPassword: confirmPasswordError || undefined,
      }));
    }
  };

  const handleBlur = (field: keyof RegisterFormData) => {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));

    const error = validateField(field, form[field], form);

    setErrors((previous) => ({
      ...previous,
      [field]: error || undefined,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    registerMutation.reset();

    // Validate everything before submitting.
    const validationErrors = validateForm(form);

    setErrors(validationErrors);

    // Mark every field as touched.
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    registerMutation.mutate(
      {
        fullName: form.fullName,
        email: form.email,
        password: form.password,
      },
      {
        onSuccess: () => {
          setForm(initialForm);
          setErrors({});
          setTouched({});
          router.push("/");
        },
      },
    );
  };

  const fullNameError = touched.fullName ? errors.fullName : undefined;
  const emailError = touched.email ? errors.email : undefined;
  const phoneError = touched.phone ? errors.phone : undefined;
  const passwordError = touched.password ? errors.password : undefined;
  const confirmPasswordError = touched.confirmPassword
    ? errors.confirmPassword
    : undefined;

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

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                type="text"
                value={form.fullName}
                onChange={(event) =>
                  handleChange("fullName", event.target.value)
                }
                onBlur={() => handleBlur("fullName")}
                placeholder="John Doe"
                aria-invalid={Boolean(fullNameError)}
                aria-describedby={fullNameError ? "fullName-error" : undefined}
              />
              {fullNameError && (
                <FieldError id="fullName-error" message={fullNameError} />
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => handleChange("email", event.target.value)}
                onBlur={() => handleBlur("email")}
                placeholder="john@example.com"
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "email-error" : undefined}
              />
              {emailError && <FieldError id="email-error" message={emailError} />}
            </div>

            <div>
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                onBlur={() => handleBlur("phone")}
                placeholder="+254712345678"
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? "phone-error" : undefined}
              />
              {phoneError && <FieldError id="phone-error" message={phoneError} />}
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(event) =>
                    handleChange("password", event.target.value)
                  }
                  onBlur={() => handleBlur("password")}
                  placeholder="Enter your password"
                  className="pr-20"
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={passwordError ? "password-error" : undefined}
                />
                <PasswordToggle
                  visible={showPassword}
                  onClick={() => setShowPassword((previous) => !previous)}
                  label="password"
                />
              </div>
              {passwordError && (
                <FieldError id="password-error" message={passwordError} />
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={(event) =>
                    handleChange("confirmPassword", event.target.value)
                  }
                  onBlur={() => handleBlur("confirmPassword")}
                  placeholder="Confirm your password"
                  className="pr-20"
                  aria-invalid={Boolean(confirmPasswordError)}
                  aria-describedby={
                    confirmPasswordError ? "confirmPassword-error" : undefined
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
              {confirmPasswordError && (
                <FieldError
                  id="confirmPassword-error"
                  message={confirmPasswordError}
                />
              )}
            </div>

            {serverError && (
              <p
                role="alert"
                className="rounded-md border border-foreground px-3 py-2 text-sm font-semibold text-foreground"
              >
                {serverError}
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
