import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface LockIconProps extends React.ComponentProps<"svg"> {
  /** "unlocked" lifts the shackle and pulls its right leg out of the body. */
  state?: "locked" | "unlocked";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function LockIcon({ state = "locked", size = 24, label, className, ...props }: LockIconProps) {
  const unlocked = state === "unlocked";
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
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path
        d="M7 11V7a5 5 0 0 1 10 0v4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{
          transform: unlocked ? "translateY(-1px)" : "translateY(0px)",
          strokeDashoffset: unlocked ? 0.21 : 0,
        }}
      />
    </svg>
  );
}
