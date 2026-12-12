import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ShieldIconProps extends React.ComponentProps<"svg"> {
  /** "verified" draws a check, "alert" an exclamation mark. */
  state?: "idle" | "verified" | "alert";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ShieldIcon({ state = "idle", size = 24, label, className, ...props }: ShieldIconProps) {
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
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path
        d="m9 12 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "verified" ? 1 : 0, strokeDashoffset: state === "verified" ? 0 : 1 }}
      />
      <path
        d="M12 8v4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "alert" ? 1 : 0, strokeDashoffset: state === "alert" ? 0 : 1 }}
      />
      <path
        d="M12 16h.01"
        strokeWidth={2}
        className={MOTION}
        style={{ opacity: state === "alert" ? 1 : 0, transitionDelay: state === "alert" ? "120ms" : "0ms" }}
      />
    </svg>
  );
}
