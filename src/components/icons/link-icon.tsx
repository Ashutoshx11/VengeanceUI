import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface LinkIconProps extends React.ComponentProps<"svg"> {
  /** "unlinked" pulls the two links apart with a small spark. */
  state?: "linked" | "unlinked";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function LinkIcon({ state = "linked", size = 24, label, className, ...props }: LinkIconProps) {
  const unlinked = state === "unlinked";

  // Each link lets go by pulling in the end that hooks through the other.
  const half = (d: string) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ strokeDashoffset: unlinked ? -0.34 : 0 }}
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
      {half("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71")}
      {half("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")}
      {["M8 5V2", "M5 8H2", "M16 19v3", "M19 16h3"].map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeDasharray={1}
          className={MOTION}
          style={{ opacity: unlinked ? 1 : 0, strokeDashoffset: unlinked ? 0 : 1 }}
        />
      ))}
    </svg>
  );
}
