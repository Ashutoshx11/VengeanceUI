import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface FoldIconProps extends React.ComponentProps<"svg"> {
  /** "folded" points the chevrons apart, "unfolded" points them together. */
  state?: "folded" | "unfolded";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function FoldIcon({ state = "folded", size = 24, label, className, ...props }: FoldIconProps) {
  // Each arm turns around its own middle, so both chevrons pass through a flat line.
  const arm = (d: string, transformOrigin: string, degrees: number) => (
    <path
      d={d}
      className={MOTION}
      style={{ transformOrigin, transform: `rotate(${state === "unfolded" ? degrees : 0}deg)` }}
    />
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-state={state}
      className={cn("overflow-visible", className)}
      {...props}
    >
      {arm("m7 9 5-5", "9.5px 6.5px", 90)}
      {arm("m12 4 5 5", "14.5px 6.5px", -90)}
      {arm("m7 15 5 5", "9.5px 17.5px", -90)}
      {arm("m12 20 5-5", "14.5px 17.5px", 90)}
    </svg>
  );
}
