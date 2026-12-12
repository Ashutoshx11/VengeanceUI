import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The bars dip and grow back one after another. */
export interface ChartIconProps extends React.ComponentProps<"svg"> {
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
  "transition-[stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const REDRAW = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 96, 255, 407, 512, 550, 521, 437, 321, 199, 94, 24, 1)",
};
const SECOND = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 78, 209, 333, 419, 450, 426, 358, 263, 163, 77, 20, 1)",
  transitionDelay: "calc(var(--move) * 80ms)",
};
const THIRD = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 78, 209, 333, 419, 450, 426, 358, 263, 163, 77, 20, 1)",
  transitionDelay: "calc(var(--move) * 160ms)",
};

export function ChartIcon({ active = false, size = 24, label, className, ...props }: ChartIconProps) {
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
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path
        d="M8 17v-3"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="M13 17V5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...SECOND }}
      />
      <path
        d="M18 17V9"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...THIRD }}
      />
    </svg>
  );
}
