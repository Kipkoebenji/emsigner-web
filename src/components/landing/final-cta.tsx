import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section-fade-in px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-lg border border-border bg-surface-muted p-6 sm:p-10 md:flex-row md:items-center lg:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Move work forward
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            Make the next signature simpler.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Create your account and bring your next document online.
          </p>
        </div>
        <ButtonLink href="/register" className="shrink-0">
          Create your account
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>
    </section>
  );
}
