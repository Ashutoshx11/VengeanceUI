import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface MenuIconProps extends React.ComponentProps<"svg"> {
  /** "close" crosses the outer lines into an X while the middle one shrinks away. */
  state?: "menu" | "close";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function MenuIcon({ state = "menu", size = 24, label, className, ...props }: MenuIconProps) {
  const close = state === "close";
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
        d="M4 5h16"
        className={MOTION}
        style={{
          transformOrigin: "12px 5px",
          transform: close ? "translateY(7px) rotate(45deg)" : "translateY(0px) rotate(0deg)",
        }}
      />
      <path
        d="M4 12h16"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", opacity: close ? 0 : 1, transform: close ? "scaleX(0)" : "scaleX(1)" }}
      />
      <path
        d="M4 19h16"
        className={MOTION}
        style={{
          transformOrigin: "12px 19px",
          transform: close ? "translateY(-7px) rotate(-45deg)" : "translateY(0px) rotate(0deg)",
        }}
      />
    </svg>
  );
}
