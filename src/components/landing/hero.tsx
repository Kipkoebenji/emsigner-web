import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function DocumentPreview() {
  return (
    <Card
      role="img"
      aria-label="Example signed document"
      className="mx-auto w-full max-w-lg p-5 transition-transform duration-150 hover:-translate-y-1 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
            Agreement
          </p>
          <h2 className="mt-2 text-base font-semibold tracking-tight">
            Consulting agreement
          </h2>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border">
          <FileText aria-hidden="true" className="size-5" strokeWidth={1.6} />
        </span>
      </div>

      <div className="space-y-3 py-5" aria-hidden="true">
        <div className="h-2 w-11/12 rounded-full bg-foreground/80" />
        <div className="h-1.5 w-full rounded-full bg-border" />
        <div className="h-1.5 w-10/12 rounded-full bg-border" />
        <div className="h-1.5 w-4/5 rounded-full bg-border" />
        <div className="h-1.5 w-full rounded-full bg-border" />
        <div className="h-1.5 w-9/12 rounded-full bg-border" />
      </div>

      <div className="rounded-md border border-dashed border-border p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium">Signature</p>
            <p className="mt-1 text-[0.7rem] text-muted">Amanda Mwangi</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[0.65rem] font-medium text-foreground">
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            Verified
          </span>
        </div>
        <svg
          aria-hidden="true"
          className="mt-3 h-12 w-48 max-w-full text-foreground"
          viewBox="0 0 220 54"
          fill="none"
        >
          <path
            d="M7 39c8-1 10-19 17-26 5-5 5 23 10 24 6 1 8-20 13-21 4-1 1 19 5 20 4 1 7-16 12-17 4-1 2 14 6 16 4 2 12-8 17-11 7-4 3 12 9 14 7 3 11-7 17-12 5-4 4 10 10 12 8 3 14-9 19-13 6-5 8 8 15 10 9 3 13-5 21-7 8-2 12 2 20 6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
        <div className="mt-1 h-px w-full bg-border" />
        <p className="mt-2 text-[0.65rem] text-muted">
          Signed securely · 14 May 2025
        </p>
      </div>
    </Card>
  );
}

export function Hero() {
  return (
    <section className="section-fade-in scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-foreground" />
            A clearer way to get documents signed
          </p>
          <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl xl:text-7xl">
            Sign with confidence. From anywhere.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Sign documents securely, from anywhere. Send, sign and share important
            paperwork without slowing down your work.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/register" className="sm:min-w-40">
              Get started
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink
              href="/login"
              variant="secondary"
              className="sm:min-w-32"
            >
              Log in
            </ButtonLink>
          </div>
          <p className="mt-5 text-xs text-muted">
            Ready when you are. Create an account to begin.
          </p>
        </div>

        <div className="relative px-2 py-4 sm:px-8">
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-2xl border border-border"
          />
          <div className="relative">
            <DocumentPreview />
          </div>
          <div className="absolute -bottom-2 left-0 hidden items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium shadow-sm sm:flex">
            <ShieldCheck aria-hidden="true" className="size-4" />
            Ready to share
          </div>
        </div>
      </div>
    </section>
  );
}
