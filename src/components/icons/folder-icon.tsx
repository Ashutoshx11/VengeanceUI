import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface FolderIconProps extends React.ComponentProps<"svg"> {
  /** "open" tips the front of the folder forward. */
  state?: "closed" | "open";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function FolderIcon({ state = "closed", size = 24, label, className, ...props }: FolderIconProps) {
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
      {/* The edges both folders share wait under the closed one, so only the front seems to move. */}
      <path
        d="M4 20a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18"
        style={{ visibility: open ? "visible" : "hidden", transition: open ? "none" : "visibility 0s linear 250ms" }}
      />
      <path d="M18 6a2 2 0 0 1 2 2v2" className={MOTION} style={{ opacity: open ? 1 : 0 }} />
      <path
        d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
        className={MOTION}
        style={{ opacity: open ? 0 : 1 }}
      />
      <path
        d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4"
        className={MOTION}
        style={{
          transformOrigin: "12px 20px",
          opacity: open ? 1 : 0,
          transform: open ? "skewX(0deg) scaleY(1)" : "skewX(18deg) scaleY(1.35)",
        }}
      />
    </svg>
  );
}
