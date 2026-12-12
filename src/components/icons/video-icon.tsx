import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface VideoIconProps extends React.ComponentProps<"svg"> {
  /** "off" draws a slash across the camera and opens a gap around it. */
  state?: "on" | "off";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function VideoIcon({ state = "on", size = 24, label, className, ...props }: VideoIconProps) {
  const off = state === "off";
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
      {/* The broken outline waits under the full one, so fading the full one opens the gap. */}
      <g style={{ visibility: off ? "visible" : "hidden", transition: off ? "none" : "visibility 0s linear 250ms" }}>
        <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
        <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      </g>
      <g className={MOTION} style={{ opacity: off ? 0 : 1 }}>
        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
        <rect x="2" y="6" width="14" height="12" rx="2" />
      </g>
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
