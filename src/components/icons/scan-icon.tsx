import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ScanIconProps extends React.ComponentProps<"svg"> {
  /** "scanning" closes the frame in around a pulsing line, "done" draws a check. */
  state?: "idle" | "scanning" | "done";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const CORNERS = [
  ["M3 7V5a2 2 0 0 1 2-2h2", 1, 1],
  ["M17 3h2a2 2 0 0 1 2 2v2", -1, 1],
  ["M21 17v2a2 2 0 0 1-2 2h-2", -1, -1],
  ["M7 21H5a2 2 0 0 1-2-2v-2", 1, -1],
] as const;

export function ScanIcon({ state = "idle", size = 24, label, className, ...props }: ScanIconProps) {
  const scanning = state === "scanning";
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
      {CORNERS.map(([d, x, y]) => (
        <path
          key={d}
          d={d}
          className={MOTION}
          style={{ transform: scanning ? `translate(${x}px, ${y}px)` : "translate(0px, 0px)" }}
        />
      ))}
      <g className={MOTION} style={{ opacity: scanning ? 1 : 0 }}>
        <path
          d="M7 12h10"
          className="animate-pulse"
          style={{ animationDuration: "1.2s", animationPlayState: scanning ? "running" : "paused" }}
        />
      </g>
      <path
        d="m8 12.5 2.75 2.75L16 9.5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "done" ? 1 : 0, strokeDashoffset: state === "done" ? 0 : 1, transitionDelay: state === "done" ? "60ms" : "0ms" }}
      />
    </svg>
  );
}
