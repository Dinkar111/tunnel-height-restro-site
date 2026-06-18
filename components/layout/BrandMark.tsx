import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Brand mark — the Tunnel Height logo image.
 * The source PNG is dark line-art on transparent; `tone="light"` inverts it to
 * white for use over the hero photo and the blue footer.
 */
export function BrandMark({
  className,
  size = 56,
  tone = "dark",
}: {
  className?: string;
  size?: number;
  tone?: "light" | "dark";
}) {
  return (
    <Image
      src="/images/TUNNEL_LOGO.png"
      alt="Tunnel Height logo"
      width={size}
      height={Math.round((size * 114) / 112)}
      priority
      className={cn(tone === "light" && "brightness-0 invert", className)}
    />
  );
}
