import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// npm is a trademark of its owner, so check the brand rules first: https://docs.npmjs.com/policies/logos-and-usage
// Brand color: #CB3837

/** The outline draws itself, then the logo fills in. */
export interface NpmLogoProps extends React.ComponentProps<"svg"> {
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
  "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z";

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

export function NpmLogo({ active = false, size = 24, label, className, ...props }: NpmLogoProps) {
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
