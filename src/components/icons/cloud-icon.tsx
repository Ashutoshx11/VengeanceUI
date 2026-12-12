import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface CloudIconProps extends React.ComponentProps<"svg"> {
  /** "syncing" spins a small ring inside the cloud, "synced" draws a check. */
  state?: "idle" | "syncing" | "synced";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function CloudIcon({ state = "idle", size = 24, label, className, ...props }: CloudIconProps) {
  const syncing = state === "syncing";
  const synced = state === "synced";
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
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      {/* Pausing keeps the spinner from jumping while it fades out. */}
      <g className={MOTION} style={{ opacity: syncing ? 1 : 0 }}>
        <path
          d="M14.5 13.5a3 3 0 1 1-2.073-2.853"
          className="animate-spin motion-reduce:animate-pulse"
          style={{ transformOrigin: "11.5px 13.5px", animationPlayState: syncing ? "running" : "paused" }}
        />
      </g>
      <path
        d="m8.5 13.5 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: synced ? 1 : 0, strokeDashoffset: synced ? 0 : 1, transitionDelay: synced ? "80ms" : "0ms" }}
      />
    </svg>
  );
}
