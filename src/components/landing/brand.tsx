import Link from "next/link";
import { FileSignature } from "lucide-react";

export function Brand() {
  return (
    <Link
      href="/"
      aria-label="KTDA Emsigner home"
      className="inline-flex items-center gap-2.5 rounded-sm text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <span className="flex size-9 items-center justify-center rounded-md bg-foreground text-background">
        <FileSignature aria-hidden="true" className="size-5" strokeWidth={1.8} />
      </span>
      <span>KTDA Emsigner</span>
    </Link>
  );
}
