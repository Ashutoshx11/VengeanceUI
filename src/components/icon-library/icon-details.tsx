"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { CLICommand } from "@/components/docs/cli-command";
import { DeferredSourceCode } from "@/components/docs/deferred-source-code";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ICONS, iconFileName, iconPoses, iconRegistryName, iconUsage, type IconItem } from "@/lib/icons-catalog";
import { cn } from "@/lib/utils";
import { IconGlyph } from "./icon-glyph";

const SIZES = [16, 20, 24, 32];

const close = () => {
  // Step back over the entry the grid added. On a shared link there is none, so clear the URL instead.
  if (window.history.state?.iconDetails) window.history.back();
  else window.history.replaceState(null, "", "/icons");
};

/** Opens for the icon named in the URL, so every icon can be linked to. */
export function IconDetails() {
  const slug = useSearchParams().get("icon");
  const icon = ICONS.find((item) => item.slug === slug);

  // Keep the last icon on screen while the dialog fades out.
  const [last, setLast] = React.useState(icon);
  if (icon && icon !== last) setLast(icon);

  return (
    <Dialog open={Boolean(icon)} onOpenChange={(open) => !open && close()}>
      <DialogContent
        // Start on the dialog itself, so a shared link doesn't open with a focus ring around the preview.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-md p-0 outline-none sm:max-w-4xl md:grid-cols-[320px_minmax(0,1fr)]"
      >
        {last && <Details key={last.slug} icon={last} />}
        <DialogClose
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function Details({ icon }: { icon: IconItem }) {
  const poses = iconPoses(icon);
  const [pose, setPose] = React.useState(poses[0]);
  const [tab, setTab] = React.useState<"Usage" | "Source">("Usage");
  const next = () => setPose(poses[(poses.indexOf(pose) + 1) % poses.length]);

  return (
    <>
      <div className="flex flex-col border-b border-border/70 md:border-b-0 md:border-r">
        <button
          type="button"
          onClick={next}
          aria-label="Play the icon"
          className="group flex h-56 cursor-pointer items-center justify-center bg-[linear-gradient(to_right,rgba(120,120,120,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.12)_1px,transparent_1px)] bg-[size:20px_20px] bg-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:h-auto md:min-h-64 md:flex-1"
        >
          <IconGlyph icon={icon} pose={pose} size={96} />
        </button>

        <div className="flex h-16 items-center justify-center gap-6 border-t border-border/70">
          {SIZES.map((size) => (
            <IconGlyph key={size} icon={icon} pose={pose} size={size} />
          ))}
        </div>

        <div role="group" aria-label="Pose" className="flex flex-wrap gap-1 border-t border-border/70 p-3">
          {poses.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setPose(name)}
              aria-pressed={pose === name}
              className={cn(
                "h-8 flex-auto cursor-pointer rounded-md px-2.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                pose === name ? "bg-foreground/[0.08] text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 space-y-5 p-5 md:p-6">
        <div className="space-y-2 pr-8">
          <DialogTitle className="font-orbitron text-xl font-medium tracking-tight">{icon.componentName}</DialogTitle>
          <DialogDescription>{icon.description}</DialogDescription>
        </div>

        <CLICommand componentName={iconRegistryName(icon)} className="[&_code]:break-all" />

        <div className="space-y-2">
          <div role="group" aria-label="Code" className="flex gap-1">
            {(["Usage", "Source"] as const).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setTab(name)}
                aria-pressed={tab === name}
                className={cn(
                  "h-8 cursor-pointer rounded-md px-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  tab === name ? "bg-foreground/[0.08] text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <DeferredSourceCode
            key={tab}
            componentName={iconRegistryName(icon)}
            fallbackSource={tab === "Usage" ? iconUsage(icon) : undefined}
            title={tab === "Usage" ? "app.tsx" : `${iconFileName(icon)}.tsx`}
            className={tab === "Source" ? "max-h-80 overflow-y-auto" : undefined}
          />
        </div>

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 font-mono text-xs">
          {icon.prop && (
            <>
              <dt>{icon.prop}</dt>
              <dd className="text-muted-foreground">{poses.map((name) => `"${name}"`).join(" | ")}</dd>
            </>
          )}
          {icon.movesOnHover && (
            <>
              <dt>active</dt>
              <dd className="text-muted-foreground">Holds the moved pose. Without it, the icon follows its group&apos;s hover.</dd>
            </>
          )}
          <dt>size</dt>
          <dd className="text-muted-foreground">number, 24 by default</dd>
          <dt>label</dt>
          <dd className="text-muted-foreground">Name for screen readers. Leave it out inside a labelled button.</dd>
        </dl>
      </div>
    </>
  );
}
