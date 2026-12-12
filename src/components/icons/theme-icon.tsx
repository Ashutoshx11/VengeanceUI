import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ThemeIconProps extends React.ComponentProps<"svg"> {
  /** "dark" pulls the sun's rays in while the moon turns into place. */
  state?: "light" | "dark";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ThemeIcon({ state = "light", size = 24, label, className, ...props }: ThemeIconProps) {
  const dark = state === "dark";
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
        d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: dark ? 0 : 1,
          transform: dark ? "rotate(45deg) scale(0.7)" : "rotate(0deg) scale(1)",
        }}
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", opacity: dark ? 0 : 1, transform: dark ? "scale(1.3)" : "scale(1)" }}
      />
      <path
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: dark ? 1 : 0,
          transform: dark ? "rotate(0deg) scale(1)" : "rotate(-40deg) scale(0.7)",
        }}
      />
    </svg>
  );
}
