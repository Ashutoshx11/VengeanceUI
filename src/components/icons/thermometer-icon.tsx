import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ThermometerIconProps extends React.ComponentProps<"svg"> {
  /** The mercury rises and falls with the state. */
  state?: "cold" | "warm" | "hot";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ThermometerIcon({ state = "cold", size = 24, label, className, ...props }: ThermometerIconProps) {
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
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
      <path d="M12 18h.01" strokeWidth={3} />
      <path
        d="M12 18V5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: { cold: 0.8, warm: 0.45, hot: 0.05 }[state], transitionDuration: "400ms" }}
      />
    </svg>
  );
}
