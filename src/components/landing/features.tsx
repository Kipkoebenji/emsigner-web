import {
  ClipboardList,
  FileCheck2,
  Fingerprint,
  LockKeyhole,
  Smartphone,
  UsersRound,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Digital signatures",
    description: "Collect clear, verifiable signatures on your documents.",
    icon: FileCheck2,
  },
  {
    title: "Role-based access",
    description: "Give each signer access that fits their role.",
    icon: UsersRound,
  },
  {
    title: "Tamper-evident records",
    description: "Make changes to signed documents easier to detect.",
    icon: Fingerprint,
  },
  {
    title: "Audit trail",
    description: "Keep a record of signing activity and key timestamps.",
    icon: ClipboardList,
  },
  {
    title: "Sign on any device",
    description: "Review and sign from desktop, tablet or mobile.",
    icon: Smartphone,
  },
  {
    title: "Secure storage",
    description: "Keep completed documents organized in one place.",
    icon: LockKeyhole,
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="section-fade-in scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Made for important work
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
          >
            Everything you need to sign with clarity.
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <Card
              key={title}
              className="flex min-h-44 flex-col p-5 transition-colors duration-150 hover:border-foreground sm:p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-md border border-border">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
