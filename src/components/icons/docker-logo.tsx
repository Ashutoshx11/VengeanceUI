import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// Docker is a trademark of its owner, so check the brand rules first: https://www.docker.com/company/newsroom/media-resources/
// Brand color: #6172FF

/** Bobs like a whale on the water. */
export interface DockerLogoProps extends React.ComponentProps<"svg"> {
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
const BOB = {
  transitionDuration: "calc(var(--move) * 1100ms)",
  transitionTimingFunction: "linear(0, 43, 70, 76, 61, 33, 0, -29, -46, -49, -39, -20, 0, 16, 25, 25, 19, 9, 0, -6, -8, -6, -3, -1, 1)",
};

export function DockerLogo({ active = false, size = 24, label, className, ...props }: DockerLogoProps) {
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
          d="M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z"
          className={MOTION}
          style={{ transformOrigin: "12px 17px", transform: "rotate(calc(var(--move) * 0.1deg))", ...BOB }}
        />
      </g>
    </svg>
  );
}
