import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SidebarIconProps extends React.ComponentProps<"svg"> {
  /** "open" slides the divider out and fills the panel. */
  state?: "open" | "closed";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SidebarIcon({ state = "open", size = 24, label, className, ...props }: SidebarIconProps) {
  const open = state === "open";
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
      <rect
        x="3"
        y="3"
        width="6"
        height="18"
        rx="2"
        fill="currentColor"
        stroke="none"
        className={MOTION}
        style={{ transformOrigin: "3px 12px", opacity: open ? 0.3 : 0, transform: open ? "scaleX(1)" : "scaleX(0.6)" }}
      />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" className={MOTION} style={{ transform: open ? "translateX(0px)" : "translateX(-2px)" }} />
    </svg>
  );
}
