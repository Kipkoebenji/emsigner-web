import {
  BadgeCheck,
  Fingerprint,
  KeyRound,
  LockKeyhole,
} from "lucide-react";

const assurances = [
  {
    title: "Encryption in transit and at rest",
    description: "Documents are protected as they move and while they are stored.",
    icon: LockKeyhole,
  },
  {
    title: "Verifiable signatures",
    description: "A completed signing record helps confirm who signed and when.",
    icon: BadgeCheck,
  },
  {
    title: "Controlled access",
    description: "Share documents with the people who need to review or sign.",
    icon: KeyRound,
  },
  {
    title: "Document integrity",
    description: "Maintain a traceable record around every completed agreement.",
    icon: Fingerprint,
  },
];

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="section-fade-in scroll-mt-24 bg-foreground px-4 py-16 text-background sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-background/65">
              Security and trust
            </p>
            <h2
              id="security-heading"
              className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
            >
              Important documents deserve careful handling.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-background/70 sm:text-base sm:leading-7">
              Keep signing clear, traceable and limited to the people involved.
              Security should support the work, not get in its way.
            </p>
          </div>

          <ul className="grid gap-0 sm:grid-cols-2">
            {assurances.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="border-t border-background/20 py-5 sm:px-4 sm:first:pl-0 sm:last:pb-0"
              >
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                <h3 className="mt-4 text-sm font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-background/70">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
