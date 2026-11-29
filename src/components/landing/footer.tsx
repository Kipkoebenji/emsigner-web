import Link from "next/link";
import { Brand } from "@/components/landing/brand";

const footerLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Brand />
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-sm text-sm text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} KTDA Emsigner
        </p>
      </div>
    </footer>
  );
}
