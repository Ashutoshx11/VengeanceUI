"use client";

import * as React from "react";
import { FileCode2 } from "lucide-react";
import { BellIcon } from "@/components/icons/bell-icon";
import { ChevronIcon } from "@/components/icons/chevron-icon";
import { EyeIcon } from "@/components/icons/eye-icon";
import { FolderIcon } from "@/components/icons/folder-icon";
import { StatusIcon } from "@/components/icons/status-icon";
import { cn } from "@/lib/utils";

const ROW = "border border-foreground/10 bg-card/80";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ICON_BUTTON = cn(
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground",
  FOCUS,
);

const SAVE_LABEL = { idle: "Save changes", loading: "Saving", success: "Saved" } as const;

/** Small working controls, so the icons can be tried where they belong. */
export function IconPlayground() {
  const [show, setShow] = React.useState(false);
  const [open, setOpen] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [save, setSave] = React.useState<keyof typeof SAVE_LABEL>("idle");

  React.useEffect(() => {
    if (save === "idle") return;
    const timer = setTimeout(() => setSave(save === "loading" ? "success" : "idle"), save === "loading" ? 1400 : 2000);
    return () => clearTimeout(timer);
  }, [save]);

  return (
    <div className="grid gap-3">
      <div className={cn(ROW, "flex items-center gap-2 p-2 pl-3")}>
        <input
          type={show ? "text" : "password"}
          defaultValue="vengeance"
          aria-label="Demo password"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent font-mono text-base outline-none md:text-sm"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className={ICON_BUTTON}
        >
          <EyeIcon state={show ? "visible" : "hidden"} size={18} />
        </button>
      </div>

      <div className={cn(ROW, "p-2 text-sm")}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="icon-playground-files"
          className={cn(
            "flex h-9 w-full cursor-pointer items-center gap-2 rounded-md px-2 transition-colors hover:bg-foreground/[0.06]",
            FOCUS,
          )}
        >
          <ChevronIcon direction={open ? "down" : "right"} size={16} className="text-muted-foreground" />
          <FolderIcon state={open ? "open" : "closed"} size={18} />
          icons
        </button>
        {/* Kept in place while closed so the panel doesn't change height. */}
        <ul
          id="icon-playground-files"
          className={cn("ml-4 border-l border-foreground/10 pl-4 transition-opacity", !open && "invisible opacity-0")}
        >
          {["copy-icon.tsx", "eye-icon.tsx"].map((file) => (
            <li key={file} className="flex h-8 items-center gap-2 font-mono text-xs text-muted-foreground">
              <FileCode2 strokeWidth={1.5} className="size-4" />
              {file}
            </li>
          ))}
        </ul>
      </div>

      <div className={cn(ROW, "flex items-center justify-between gap-3 p-2 pl-3 text-sm")}>
        <span>
          Notifications <span className="text-muted-foreground">{muted ? "muted" : "on"}</span>
        </span>
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          aria-label={muted ? "Turn notifications on" : "Mute notifications"}
          className={ICON_BUTTON}
        >
          <BellIcon state={muted ? "muted" : "ringing"} size={18} />
        </button>
      </div>

      <button
        type="button"
        onClick={() => save === "idle" && setSave("loading")}
        aria-disabled={save !== "idle"}
        className={cn(
          "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/90 aria-disabled:cursor-default",
          FOCUS,
        )}
      >
        <StatusIcon state={save} size={18} />
        <span aria-live="polite">{SAVE_LABEL[save]}</span>
      </button>
    </div>
  );
}
