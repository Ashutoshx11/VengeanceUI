import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface GaugeIconProps extends React.ComponentProps<"svg"> {
  /** Swings the needle to match the level. */
  state?: "low" | "medium" | "high";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function GaugeIcon({ state = "low", size = 24, label, className, ...props }: GaugeIconProps) {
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
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      <path
        d="m12 14 4-4"
        className={MOTION}
        style={{
          transformOrigin: "12px 14px",
          transform: `rotate(${{ low: -90, medium: -45, high: 0 }[state]}deg)`,
          // Overshoots a little, like a real needle.
          transitionDuration: "400ms",
          transitionTimingFunction: "cubic-bezier(0.34, 1.15, 0.64, 1)",
        }}
      />
    </svg>
  );
}
