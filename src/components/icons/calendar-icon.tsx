import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface CalendarIconProps extends React.ComponentProps<"svg"> {
  /** "booked" draws a check while the rings dip. */
  state?: "idle" | "booked";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// Down and back up, as multiples of the 0.001px the rings move. It needs no keyframes.
const DIP = "linear(0, 540, 900, 900, 660, 300, 1)";

export function CalendarIcon({ state = "idle", size = 24, label, className, ...props }: CalendarIconProps) {
  const booked = state === "booked";
  const rings = {
    transform: booked ? "translateY(0.001px)" : "translateY(0px)",
    ...(booked && { transitionTimingFunction: DIP }),
  };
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
      <path d="M8 2v3" className={MOTION} style={rings} />
      <path d="M16 2v3" className={MOTION} style={rings} />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path
        d="m9 15 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: booked ? 1 : 0, strokeDashoffset: booked ? 0 : 1, transitionDelay: booked ? "40ms" : "0ms" }}
      />
    </svg>
  );
}
