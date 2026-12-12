import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface UserIconProps extends React.ComponentProps<"svg"> {
  /** "added" turns the plus into a check. */
  state?: "add" | "added";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function UserIcon({ state = "add", size = 24, label, className, ...props }: UserIconProps) {
  const added = state === "added";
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
      <path d="M2 21a8 8 0 0 1 13.292-6" />
      <circle cx="10" cy="8" r="5" />
      <path
        d="M19 16v6M22 19h-6"
        className={MOTION}
        style={{
          transformOrigin: "19px 19px",
          opacity: added ? 0 : 1,
          transform: added ? "rotate(45deg) scale(0.6)" : "rotate(0deg) scale(1)",
        }}
      />
      <path
        d="m16 19 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: added ? 1 : 0, strokeDashoffset: added ? 0 : 1, transitionDelay: added ? "60ms" : "0ms" }}
      />
    </svg>
  );
}
