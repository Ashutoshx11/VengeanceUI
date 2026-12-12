import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface PullRequestIconProps extends React.ComponentProps<"svg"> {
  /** "merged" bends the branch back into the trunk, "closed" cuts it off with a cross. */
  state?: "open" | "merged" | "closed";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function PullRequestIcon({ state = "open", size = 24, label, className, ...props }: PullRequestIconProps) {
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
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M6 9v12" />
      {/* Starts at the lower dot, so closing can leave just a stub above it. */}
      <path
        d="M18 15V8a2 2 0 0 0-2-2h-3"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "merged" ? 0 : 1, strokeDashoffset: { open: 0, merged: 1, closed: 0.74 }[state] }}
      />
      <path
        d="M6 9a9 9 0 0 0 9 9"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "merged" ? 1 : 0, strokeDashoffset: state === "merged" ? 0 : 1, transitionDelay: state === "merged" ? "60ms" : "0ms" }}
      />
      <path
        d="m15.5 3.5 5 5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "closed" ? 1 : 0, strokeDashoffset: state === "closed" ? 0 : 1, transitionDelay: state === "closed" ? "60ms" : "0ms" }}
      />
      <path
        d="m20.5 3.5-5 5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "closed" ? 1 : 0, strokeDashoffset: state === "closed" ? 0 : 1, transitionDelay: state === "closed" ? "110ms" : "0ms" }}
      />
    </svg>
  );
}
