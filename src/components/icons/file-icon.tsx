import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface FileIconProps extends React.ComponentProps<"svg"> {
  /** "add" swaps the lines of text for a plus, "done" for a check. */
  state?: "text" | "add" | "done";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function FileIcon({ state = "text", size = 24, label, className, ...props }: FileIconProps) {
  const line = (d: string, when: typeof state) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ opacity: state === when ? 1 : 0, strokeDashoffset: state === when ? 0 : 1 }}
    />
  );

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
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      {line("M8 9h2", "text")}
      {line("M8 13h8", "text")}
      {line("M8 17h8", "text")}
      {line("M9 15h6", "add")}
      {line("M12 12v6", "add")}
      {line("m9 15 2 2 4-4", "done")}
    </svg>
  );
}
