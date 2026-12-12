import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// Stripe is a trademark of its owner.
// Brand color: #635BFF

/** The outline draws itself, then the logo fills in. */
export interface StripeLogoProps extends React.ComponentProps<"svg"> {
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
  "M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z";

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

export function StripeLogo({ active = false, size = 24, label, className, ...props }: StripeLogoProps) {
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
