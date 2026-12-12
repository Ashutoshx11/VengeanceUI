import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface LayoutIconProps extends React.ComponentProps<"svg"> {
  /** "list" opens the two right squares into lines of text. */
  state?: "grid" | "list";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function LayoutIcon({ state = "grid", size = 24, label, className, ...props }: LayoutIconProps) {
  const list = state === "list";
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
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      {[3, 14].map((y) => (
        <React.Fragment key={y}>
          <rect x="14" y={y} width="7" height="7" rx="1" className={MOTION} style={{ opacity: list ? 0 : 1 }} />
          {/* The top and bottom edges of the square, closing in to become the lines. */}
          {[1, -1].map((shift) => (
            <path
              key={shift}
              d={`M14 ${shift === 1 ? y : y + 7}h7`}
              className={MOTION}
              style={{ opacity: list ? 1 : 0, transform: `translateY(${list ? shift : 0}px)` }}
            />
          ))}
        </React.Fragment>
      ))}
    </svg>
  );
}
