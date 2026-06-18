import { cn } from "@/lib/cn";

/**
 * The recurring centered section title used across the page — italic display
 * serif in brand blue, optionally with a supporting subtitle underneath.
 */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto" : "text-left",
        "max-w-2xl",
        className,
      )}
    >
      <h2 className="font-display italic text-3xl sm:text-4xl text-brand">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-muted leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
