import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ToggleIconProps extends React.ComponentProps<"svg"> {
  /** "on" slides the knob across and fills the track. */
  state?: "off" | "on";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ToggleIcon({ state = "off", size = 24, label, className, ...props }: ToggleIconProps) {
  const on = state === "on";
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
      <rect x="2" y="5" width="20" height="14" rx="7" />
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="7"
        fill="currentColor"
        stroke="none"
        className={MOTION}
        style={{ opacity: on ? 0.3 : 0 }}
      />
      <g className={MOTION} style={{ transform: on ? "translateX(6px)" : "translateX(0px)" }}>
        <circle cx="9" cy="12" r="3" />
        <circle cx="9" cy="12" r="3" fill="currentColor" stroke="none" className={MOTION} style={{ opacity: on ? 1 : 0 }} />
      </g>
    </svg>
  );
}
