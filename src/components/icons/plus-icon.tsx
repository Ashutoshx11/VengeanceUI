import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface PlusIconProps extends React.ComponentProps<"svg"> {
  /** "minus" turns the upright line flat, "close" turns the whole plus into an X. */
  state?: "plus" | "minus" | "close";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function PlusIcon({ state = "plus", size = 24, label, className, ...props }: PlusIconProps) {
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
      <g
        className={MOTION}
        style={{ transformOrigin: "12px 12px", transform: state === "close" ? "rotate(45deg)" : "rotate(0deg)" }}
      >
        <path d="M5 12h14" />
        <path
          d="M12 5v14"
          className={MOTION}
          style={{
            transformOrigin: "12px 12px",
            opacity: state === "minus" ? 0 : 1,
            transform: state === "minus" ? "rotate(90deg)" : "rotate(0deg)",
          }}
        />
      </g>
    </svg>
  );
}
