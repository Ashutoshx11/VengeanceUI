import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// Upwork is a trademark of its owner.
// Brand color: #6FDA44

/** The outline draws itself, then the logo fills in. */
export interface UpworkLogoProps extends React.ComponentProps<"svg"> {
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
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const SHAPE =
  "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const FILL = {
  transitionDuration: "calc(var(--move) * 950ms)",
  transitionTimingFunction: "linear(0, 860 12%, 880 48%, 1)",
};
const LINE = {
  transitionDuration: "calc(var(--move) * 950ms)",
  // Opacity first, then the line.
  transitionTimingFunction: "linear(0, 1000 5%, 1000 70%, 1), linear(0, 1000 0% 4%, 640 22%, 260 44%, 60 58%, 1 66%)",
};

export function UpworkLogo({ active = false, size = 24, label, className, ...props }: UpworkLogoProps) {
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
          d={SHAPE}
          className={MOTION}
          style={{ opacity: "calc(1 - var(--move) * 0.001)", ...FILL }}
        />
        <path
          d={SHAPE}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.9}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          className={MOTION}
          style={{
            opacity: "calc(var(--move) * 0.001)",
            strokeDashoffset: "calc(var(--move) * 0.001px)",
            ...LINE,
          }}
        />
      </g>
    </svg>
  );
}
