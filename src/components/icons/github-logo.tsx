import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// GitHub is a trademark of its owner, so check the brand rules first: https://github.com/logos
// Brand color: #181717

/** The outline draws itself, then the logo fills in. */
export interface GithubLogoProps extends React.ComponentProps<"svg"> {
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
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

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

export function GithubLogo({ active = false, size = 24, label, className, ...props }: GithubLogoProps) {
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
