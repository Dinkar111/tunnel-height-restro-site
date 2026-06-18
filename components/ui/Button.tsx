import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-[#1f2430] hover:bg-accent-dark",
  outline: "border border-accent text-accent hover:bg-accent/15",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

/** Brand call-to-action. Renders an anchor via next/link so it works for
 *  in-page (#hash) and route links alike. */
export function Button({
  href,
  variant = "primary",
  className,
  children,
}: ButtonProps) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
