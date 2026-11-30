"use client";

import type { ChangeEvent } from "react";
import type { UserRole } from "@/features/auth";

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "MEMBER", label: "Member" },
  { value: "SECRETARY", label: "Secretary" },
  { value: "CHAIRPERSON", label: "Chairperson" },
];

type RoleSelectProps = {
  userName: string;
  role: UserRole | null;
  disabled?: boolean;
  describedBy?: string;
  onChange: (role: UserRole | null) => void;
};

export function RoleSelect({
  userName,
  role,
  disabled = false,
  describedBy,
  onChange,
}: RoleSelectProps) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value;
    if (value === "") {
      onChange(null);
    } else {
      const selectedRole = ROLE_OPTIONS.find((option) => option.value === value);
      if (selectedRole) {
        onChange(selectedRole.value);
      }
    }
  };

  return (
    <select
      aria-label={`Assign role to ${userName}`}
      aria-describedby={describedBy}
      className="min-h-11 w-full min-w-36 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground"
      disabled={disabled}
      value={role ?? ""}
      onChange={handleChange}
    >
      <option value="">{role === null ? "Assign role" : "Revoke role"}</option>
      {ROLE_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
