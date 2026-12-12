import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// Google is a trademark of its owner, so check the brand rules first: https://about.google/brand-resource-center/brand-elements/
// Brand color: #4285F4

/** The outline draws itself, then the logo fills in. */
export interface GoogleLogoProps extends React.ComponentProps<"svg"> {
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
  "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";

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

export function GoogleLogo({ active = false, size = 24, label, className, ...props }: GoogleLogoProps) {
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
