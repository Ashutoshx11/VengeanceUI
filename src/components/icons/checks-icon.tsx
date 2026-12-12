import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ChecksIconProps extends React.ComponentProps<"svg"> {
  /** "delivered" draws a second check behind the first, as in a chat. */
  state?: "sent" | "delivered";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ChecksIcon({ state = "sent", size = 24, label, className, ...props }: ChecksIconProps) {
  const delivered = state === "delivered";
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
      <path
        d="M18 6 7 17l-5-5"
        className={MOTION}
        style={{ transform: delivered ? "translateX(0px)" : "translateX(2px)" }}
      />
      <path
        d="m13 16 1.5 1.5L22 10"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: delivered ? 1 : 0, strokeDashoffset: delivered ? 0 : 1, transitionDelay: delivered ? "40ms" : "0ms" }}
      />
    </svg>
  );
}
