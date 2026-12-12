import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface MicIconProps extends React.ComponentProps<"svg"> {
  /** "muted" draws a slash across the mic and opens a gap around it. */
  state?: "on" | "muted";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function MicIcon({ state = "on", size = 24, label, className, ...props }: MicIconProps) {
  const muted = state === "muted";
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
      <path d="M12 19v3" />
      {/* The broken outline waits under the full one, so fading the full one opens the gap. */}
      <g style={{ visibility: muted ? "visible" : "hidden", transition: muted ? "none" : "visibility 0s linear 250ms" }}>
        <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
        <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
        <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
        <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
      </g>
      <g className={MOTION} style={{ opacity: muted ? 0 : 1 }}>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <rect x="9" y="2" width="6" height="13" rx="3" />
      </g>
      <path
        d="m2 2 20 20"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: muted ? 1 : 0, strokeDashoffset: muted ? 0 : 1 }}
      />
    </svg>
  );
}
