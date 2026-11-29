import { Download, PenLine, Upload } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "Upload",
    description: "Add your document and choose who needs to sign.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Sign",
    description: "Sign securely from any browser, on any device.",
    icon: PenLine,
  },
  {
    number: "03",
    title: "Share or download",
    description: "Send the completed document or keep a copy for your records.",
    icon: Download,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-fade-in scroll-mt-24 bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Simple by design
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
          >
            From draft to done in three steps.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Keep the process clear for everyone involved.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <Card key={number} className="flex min-h-56 flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tabular-nums text-muted">
                  {number}
                </span>
                <span className="flex size-10 items-center justify-center rounded-md border border-border">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                </span>
              </div>
              <h3 className="mt-7 text-lg font-semibold tracking-tight">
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
