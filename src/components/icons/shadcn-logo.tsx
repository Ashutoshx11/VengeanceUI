import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// shadcn/ui is a trademark of its owner.
// Brand color: #000000

/** The two lines slide past each other. */
export interface ShadcnLogoProps extends React.ComponentProps<"svg"> {
  /** Holds the moved pose. Otherwise the logo moves while a parent with the `group` class is hovered or focused. */
  active?: boolean;
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the logo is hidden from screen readers. */
  label?: string;
}

// Every moving part below multiplies by --move: 0 at rest, 1 while the logo is active.
const FOLLOW = "[--move:0] group-hover:[--move:1] group-focus-visible:[--move:1]";
const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const SLIDE = {
  transitionDuration: "calc(var(--move) * 750ms)",
  transitionTimingFunction: "linear(0, 174, 464, 741, 931, 1000, 946, 795, 584, 362, 171, 44, 1)",
};

export function ShadcnLogo({ active = false, size = 24, label, className, ...props }: ShadcnLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-active={active}
      className={cn("overflow-visible", active ? "[--move:1]" : FOLLOW, className)}
      {...props}
    >
      {/* Solid logos look bigger than line icons, so this one sits a little inside the frame. */}
      <g transform="translate(1.8 1.8) scale(0.85)">
        <path
          d="M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0Z"
          className={MOTION}
          style={{
            transform: "translate(calc(var(--move) * -0.0028px), calc(var(--move) * 0.0028px))",
            ...SLIDE,
          }}
        />
        <path
          d="M20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z"
          className={MOTION}
          style={{
            transform: "translate(calc(var(--move) * 0.0028px), calc(var(--move) * -0.0028px))",
            ...SLIDE,
          }}
        />
      </g>
    </svg>
  );
}
