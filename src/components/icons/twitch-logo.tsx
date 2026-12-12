import * as React from "react";
import { cn } from "@/lib/utils";

// Drawing from Simple Icons (CC0): https://simpleicons.org
// Twitch is a trademark of its owner, so check the brand rules first: https://brand.twitch.tv
// Brand color: #9146FF

/** Blinks twice. */
export interface TwitchLogoProps extends React.ComponentProps<"svg"> {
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
const BLINK = {
  transitionDuration: "calc(var(--move) * 750ms)",
  transitionTimingFunction: "linear(0, 500, 1000, 1000, 400, 1 40%, 1 52%, 500, 1000, 1000, 400, 1)",
};

export function TwitchLogo({ active = false, size = 24, label, className, ...props }: TwitchLogoProps) {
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
        <path d="M6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
        <path
          d="M11.571 4.714h1.715v5.143h-1.715zM16.286 4.714H18v5.143h-1.714z"
          className={MOTION}
          style={{
            transformOrigin: "12px 7.286px",
            transform: "scaleY(calc(1 - var(--move) * 0.001))",
            ...BLINK,
          }}
        />
      </g>
    </svg>
  );
}
