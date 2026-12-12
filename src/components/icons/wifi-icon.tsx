import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface WifiIconProps extends React.ComponentProps<"svg"> {
  /** "weak" dims the outer bars, "off" draws a slash across them. */
  state?: "strong" | "weak" | "off";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function WifiIcon({ state = "strong", size = 24, label, className, ...props }: WifiIconProps) {
  const off = state === "off";
  const bars = { strong: 1, weak: 0.25, off: 0 }[state];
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
      <path d="M12 20h.01" strokeWidth={2} />
      <path d="M8.5 16.429a5 5 0 0 1 7 0" />
      {/* The broken outline waits under the full one, so fading the full one opens the gap. */}
      <g style={{ visibility: off ? "visible" : "hidden", transition: off ? "none" : "visibility 0s linear 250ms" }}>
        <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
        <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
        <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
        <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
      </g>
      <path d="M5 12.859a10 10 0 0 1 14 0" className={MOTION} style={{ opacity: bars }} />
      <path d="M2 8.82a15 15 0 0 1 20 0" className={MOTION} style={{ opacity: bars }} />
      <path
        d="m2 2 20 20"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: off ? 1 : 0, strokeDashoffset: off ? 0 : 1 }}
      />
    </svg>
  );
}
