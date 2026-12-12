import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** Hops while its tape is stuck down again. */
export interface PackageIconProps extends React.ComponentProps<"svg"> {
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
  "transition-[transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const REDRAW = {
  transitionDuration: "calc(var(--move) * 650ms)",
  transitionTimingFunction: "linear(0, 78, 209, 333, 419, 450, 426, 358, 263, 163, 77, 20, 1)",
};
const HOP = {
  transitionDuration: "calc(var(--move) * 550ms)",
  transitionTimingFunction: "linear(0, 139, 371, 592, 745, 800, 757, 636, 468, 290, 137, 35, 1)",
};

export function PackageIcon({ active = false, size = 24, label, className, ...props }: PackageIconProps) {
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
      <g className={MOTION} style={{ transform: "translateY(calc(var(--move) * -0.001px))", ...HOP }}>
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path
          d="m7.5 4.27 9 5.15"
          pathLength={1}
          strokeDasharray={1}
          className={MOTION}
          style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
        />
      </g>
    </svg>
  );
}
