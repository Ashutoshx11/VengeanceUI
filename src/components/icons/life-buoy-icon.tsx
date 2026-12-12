import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** Turns a little and comes back. */
export interface LifeBuoyIconProps extends React.ComponentProps<"svg"> {
  /** Holds the moved pose. Otherwise the icon moves while a parent with the `group` class is hovered or focused. */
  active?: boolean;
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

// Every moving part below multiplies by --move: 0 at rest, 1 while the icon is active.
const FOLLOW = "[--move:0] group-hover:[--move:1] group-focus-visible:[--move:1]";
const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const TURN = {
  transitionDuration: "calc(var(--move) * 650ms)",
  transitionTimingFunction: "linear(0, 35, 93, 148, 186, 200, 189, 159, 117, 72, 34, 9, 1)",
};

export function LifeBuoyIcon({ active = false, size = 24, label, className, ...props }: LifeBuoyIconProps) {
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
      data-active={active}
      className={cn("overflow-visible", active ? "[--move:1]" : FOLLOW, className)}
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path
        d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          transform: "rotate(calc(var(--move) * 0.1deg))",
          ...TURN,
        }}
      />
    </svg>
  );
}
