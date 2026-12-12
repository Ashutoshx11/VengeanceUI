import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface EyeIconProps extends React.ComponentProps<"svg"> {
  /** "hidden" draws a slash across the eye and opens a gap around it. */
  state?: "visible" | "hidden";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function EyeIcon({ state = "visible", size = 24, label, className, ...props }: EyeIconProps) {
  const hidden = state === "hidden";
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
      {/* The broken outline waits under the full one, so fading the full one opens the gap. */}
      <g style={{ visibility: hidden ? "visible" : "hidden", transition: hidden ? "none" : "visibility 0s linear 250ms" }}>
        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
        <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      </g>
      <g className={MOTION} style={{ opacity: hidden ? 0 : 1 }}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </g>
      <path
        d="m2 2 20 20"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: hidden ? 1 : 0, strokeDashoffset: hidden ? 0 : 1 }}
      />
    </svg>
  );
}
