import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The lid lifts and settles back on the box. */
export interface GiftIconProps extends React.ComponentProps<"svg"> {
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
const JUMP = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 244, 649, 1037, 1303, 1400, 1325, 1112, 818, 507, 239, 62, 1)",
};

export function GiftIcon({ active = false, size = 24, label, className, ...props }: GiftIconProps) {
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
      <path d="M12 11v10" />
      <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 9px",
          transform: "translateY(calc(var(--move) * -0.001px)) rotate(calc(var(--move) * 0.003deg))",
          ...JUMP,
        }}
      >
        <rect x="3" y="7" width="18" height="4" rx="1" />
        <path d="M12 7v4" />
        <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
      </g>
    </svg>
  );
}
