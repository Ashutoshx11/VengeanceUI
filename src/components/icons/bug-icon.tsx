import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The legs wriggle. */
export interface BugIconProps extends React.ComponentProps<"svg"> {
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
const WRIGGLE = {
  transitionDuration: "calc(var(--move) * 650ms)",
  transitionTimingFunction: "linear(0, 36, 51, 41, 15, -13, -31, -31, -18, 0, 13, 17, 12, 4, -3, -5, -3, -1, 1)",
};

export function BugIcon({ active = false, size = 24, label, className, ...props }: BugIconProps) {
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
      <path d="M12 20v-9" />
      <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
      <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
      <path d="M14.12 3.88 16 2" />
      <path d="m8 2 1.88 1.88" />
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 13px",
          transform: "rotate(calc(var(--move) * 0.1deg))",
          ...WRIGGLE,
        }}
      >
        <path d="M3 5a4 4 0 0 0 3.55 3.97" />
        <path d="M6 13H2" />
        <path d="M3 21a4 4 0 0 1 3.81-4" />
      </g>
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 13px",
          transform: "rotate(calc(var(--move) * -0.1deg))",
          ...WRIGGLE,
        }}
      >
        <path d="M21 5a4 4 0 0 1-3.55 3.97" />
        <path d="M22 13h-4" />
        <path d="M21 21a4 4 0 0 0-3.81-4" />
      </g>
    </svg>
  );
}
