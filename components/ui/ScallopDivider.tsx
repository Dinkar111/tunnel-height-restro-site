import { cn } from "@/lib/cn";

/**
 * The decorative scalloped white edge that caps the bottom of the hero —
 * a row of upward semicircle bumps fading into the white section below.
 *
 * Implemented as a solid white block with a two-layer mask: repeating circles
 * along the top for the bumps, plus a full-width band below them so the block
 * stays solid underneath.
 */
export function ScallopDivider({
  className,
  bump = 40,
  height = 64,
}: {
  className?: string;
  /** Diameter of each scallop in px. */
  bump?: number;
  /** Total height of the white block in px. */
  height?: number;
}) {
  const radius = bump / 2;

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none w-full bg-white", className)}
      style={{
        height,
        maskImage: `radial-gradient(circle ${radius}px at ${radius}px ${radius}px, #000 98%, transparent 100%), linear-gradient(#000, #000)`,
        maskSize: `${bump}px ${bump}px, 100% calc(100% - ${radius}px)`,
        maskPosition: "left top, left bottom",
        maskRepeat: "repeat-x, no-repeat",
        WebkitMaskImage: `radial-gradient(circle ${radius}px at ${radius}px ${radius}px, #000 98%, transparent 100%), linear-gradient(#000, #000)`,
        WebkitMaskSize: `${bump}px ${bump}px, 100% calc(100% - ${radius}px)`,
        WebkitMaskPosition: "left top, left bottom",
        WebkitMaskRepeat: "repeat-x, no-repeat",
      }}
    />
  );
}
