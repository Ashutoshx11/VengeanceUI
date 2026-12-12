import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The windows flicker softly, floor by floor. */
export interface BuildingIconProps extends React.ComponentProps<"svg"> {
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
  "transition-opacity duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const DIM = {
  transitionDuration: "calc(var(--move) * 550ms)",
  transitionTimingFunction: "linear(0, 122, 325, 518, 652, 700, 662, 556, 409, 254, 120, 31, 1)",
};

export function BuildingIcon({ active = false, size = 24, label, className, ...props }: BuildingIconProps) {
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
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      {[14, 10, 6].map((y, floor) => (
        <path
          key={y}
          d={`M8 ${y}h.01M12 ${y}h.01M16 ${y}h.01`}
          className={MOTION}
          style={{
            opacity: "calc(1 - var(--move) * 0.001)",
            ...DIM,
            transitionDelay: `calc(var(--move) * ${floor * 90}ms)`,
          }}
        />
      ))}
    </svg>
  );
}
