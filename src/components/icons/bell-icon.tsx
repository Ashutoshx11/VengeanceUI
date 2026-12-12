import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface BellIconProps extends React.ComponentProps<"svg"> {
  /** "ringing" swings the bell once and adds sound lines, "muted" draws a slash across it. */
  state?: "idle" | "ringing" | "muted";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// A fading swing, as multiples of the 0.1deg the bell turns. It needs no keyframes, and it ends upright.
const SWING =
  "linear(0, 41, 61, 54, 27, -7, -33, -42, -34, -14, 8, 23, 25, 18, 5, -6, -12, -11, -6, -1, 2, 3, 2, 1, 1)";

export function BellIcon({ state = "idle", size = 24, label, className, ...props }: BellIconProps) {
  const ringing = state === "ringing";
  const muted = state === "muted";

  const wave = (d: string) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ opacity: ringing ? 1 : 0, strokeDashoffset: ringing ? 0 : 1, transitionDelay: ringing ? "80ms" : "0ms" }}
    />
  );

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
      data-state={state}
      className={cn("overflow-visible", className)}
      {...props}
    >
      {wave("M4 2C2.8 3.7 2 5.7 2 8")}
      {wave("M20 2c1.2 1.7 2 3.7 2 6")}
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 2px",
          transform: ringing ? "rotate(0.1deg)" : "rotate(0deg)",
          ...(ringing && { transitionDuration: "800ms", transitionTimingFunction: SWING }),
        }}
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        {/* The broken outline waits under the full one, so fading the full one opens the gap. */}
        <g style={{ visibility: muted ? "visible" : "hidden", transition: muted ? "none" : "visibility 0s linear 250ms" }}>
          <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" />
          <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />
        </g>
        <path
          d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
          className={MOTION}
          style={{ opacity: muted ? 0 : 1 }}
        />
      </g>
      <path
        d="m2 2 20 20"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: muted ? 1 : 0, strokeDashoffset: muted ? 0 : 1 }}
      />
    </svg>
  );
}
