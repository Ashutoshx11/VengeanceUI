import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ExpandIconProps extends React.ComponentProps<"svg"> {
  /** "collapse" slides both arrowheads inward while they fold to point the other way. */
  state?: "expand" | "collapse";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ExpandIcon({ state = "expand", size = 24, label, className, ...props }: ExpandIconProps) {
  const collapse = state === "collapse";
  const turn = (degrees: number) => `rotate(${collapse ? degrees : 0}deg)`;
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
      <path d="m21 3-7 7" />
      <path d="m3 21 7-7" />
      <g className={MOTION} style={{ transform: collapse ? "translate(-7px, 7px)" : "translate(0px, 0px)" }}>
        <path d="M15 3h6" className={MOTION} style={{ transformOrigin: "21px 3px", transform: turn(90) }} />
        <path d="M21 3v6" className={MOTION} style={{ transformOrigin: "21px 3px", transform: turn(-90) }} />
      </g>
      <g className={MOTION} style={{ transform: collapse ? "translate(7px, -7px)" : "translate(0px, 0px)" }}>
        <path d="M9 21H3" className={MOTION} style={{ transformOrigin: "3px 21px", transform: turn(90) }} />
        <path d="M3 21v-6" className={MOTION} style={{ transformOrigin: "3px 21px", transform: turn(-90) }} />
      </g>
    </svg>
  );
}
