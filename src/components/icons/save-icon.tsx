import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SaveIconProps extends React.ComponentProps<"svg"> {
  /** "saved" drops the label out of the disk and draws a check. */
  state?: "idle" | "saved";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SaveIcon({ state = "idle", size = 24, label, className, ...props }: SaveIconProps) {
  const saved = state === "saved";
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
      <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      <path
        d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"
        className={MOTION}
        style={{
          transformOrigin: "12px 21px",
          opacity: saved ? 0 : 1,
          transform: saved ? "scaleY(0.4)" : "scaleY(1)",
        }}
      />
      <path
        d="m9 14.5 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: saved ? 1 : 0, strokeDashoffset: saved ? 0 : 1, transitionDelay: saved ? "80ms" : "0ms" }}
      />
    </svg>
  );
}
