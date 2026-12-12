import type { Metadata } from "next";
import { Shapes } from "lucide-react";
import { DeferredSourceCode } from "@/components/docs/deferred-source-code";
import { CopyCommand } from "@/components/icon-library/copy-command";
import { IconGallery } from "@/components/icon-library/icon-gallery";
import { IconPlayground } from "@/components/icon-library/icon-playground";
import { IconSwapDemo } from "@/components/icon-library/icon-swap-demo";
import Container from "@/components/landing/container";
import Heading from "@/components/landing/heading";
import SubHeading from "@/components/landing/subheading";
import { ICON_BUNDLE, ICONS, LOGO_BUNDLE } from "@/lib/icons-catalog";
import { getShadcnAddCommand } from "@/lib/registry";

const logoCount = ICONS.filter((icon) => icon.category === "Logos").length;
const iconCount = ICONS.length - logoCount;

const description = `${iconCount} animated React icons and ${logoCount} brand logos that follow your app's state or a hover. Plain CSS, no animation library, one file each.`;

export const metadata: Metadata = {
  title: "Animated Icons",
  description,
  alternates: { canonical: "/icons" },
  openGraph: { url: "/icons", title: "Animated Icons | Vengeance UI", description },
};

const SWAP_USAGE = `import { IconSwap } from "@/components/icons/icon-swap";
import { Mic, MicOff } from "lucide-react";

<IconSwap
  active={muted}
  from={<Mic />}
  to={<MicOff />}
  effect="rotate"
/>`;

const NOTES = [
  {
    title: "Just CSS",
    description: "No animation library and no hooks, so the icons work in server components too.",
  },
  {
    title: "Respects reduced motion",
    description: "Icons switch instantly for people who ask for less motion, and spinners fade instead of turning.",
  },
  {
    title: "Yours to edit",
    description: "Each icon is one file in your project. They take your text color and any SVG prop, such as strokeWidth.",
  },
];

export default function IconsPage() {
  return (
    <>
      <section className="border-b border-border/70">
        <Container>
          <div className="grid overflow-hidden md:border-x md:border-border/70 lg:min-h-[520px] lg:grid-cols-[minmax(0,1fr)_430px]">
            <div className="flex min-w-0 flex-col justify-center gap-8 border-b border-border/70 px-4 py-12 md:px-8 md:py-16 lg:border-b-0 lg:border-r">
              <div className="flex w-fit items-center gap-2 rounded-md border border-foreground/10 bg-foreground/[0.035] px-3 py-1.5 font-mono text-xs text-muted-foreground">
                <Shapes className="size-3.5 text-foreground" />
                Icon library
              </div>

              <div className="max-w-3xl space-y-5">
                <Heading as="h1" variant="big">
                  Animated icons
                  <span className="block bg-linear-to-r from-zinc-700 via-zinc-950 to-zinc-600 bg-clip-text text-transparent dark:from-zinc-500 dark:via-zinc-100 dark:to-zinc-500">
                    that follow your state.
                  </span>
                </Heading>
                <SubHeading variant="big" className="max-w-2xl">
                  {iconCount} icons for the things apps switch all day: copied, saved, muted, open. Plus {logoCount} brand
                  logos. Each one moves in its own small way.
                </SubHeading>
              </div>

              <div className="max-w-xl space-y-2">
                <CopyCommand command={getShadcnAddCommand(ICON_BUNDLE)} label="Copy the command that installs every icon" />
                <p className="text-sm text-muted-foreground">
                  Installs every icon. The brand logos come separately as {LOGO_BUNDLE}.json, and you can add anything one by
                  one below.
                </p>
              </div>
            </div>

            <div className="relative flex flex-col justify-center bg-muted/35 p-4 dark:bg-muted/20 md:p-8">
              <div
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(120, 120, 120, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(120, 120, 120, 0.12) 1px, transparent 1px)",
                  backgroundSize: "34px 34px",
                }}
              />
              <div className="relative mx-auto w-full max-w-md border border-foreground/10 bg-background/80 p-4 backdrop-blur dark:bg-background/65">
                <h2 className="mb-4 border-b border-foreground/10 pb-3 font-orbitron text-sm font-semibold">Try them in place</h2>
                <IconPlayground />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="library" className="scroll-mt-16">
        <Container>
          <div className="md:border-x md:border-border/70">
            <div className="space-y-3 border-b border-border/70 px-4 py-8 md:px-8 md:py-12">
              <Heading variant="medium">All icons</Heading>
              <SubHeading>
                <span className="[@media(hover:none)]:hidden">Hover an icon to play it. Click for the code.</span>
                <span className="[@media(hover:hover)]:hidden">Tap an icon to play it and get the code.</span>
              </SubHeading>
            </div>
            <IconGallery />
          </div>
        </Container>
      </section>

      <section id="icon-swap" className="scroll-mt-16">
        <Container>
          <div className="md:border-x md:border-border/70">
            <div className="grid lg:grid-cols-2">
              <div className="flex min-w-0 flex-col justify-center gap-6 border-b border-border/70 px-4 py-10 md:px-8 lg:border-r">
                <div className="space-y-3">
                  <Heading variant="medium">Bring your own icons</Heading>
                  <SubHeading>
                    IconSwap animates between any two icons, from Lucide or anywhere else. Pick one of three effects.
                  </SubHeading>
                </div>
                <CopyCommand command={getShadcnAddCommand("icon-swap")} label="Copy the install command for IconSwap" />
              </div>
              <div className="min-w-0">
                <IconSwapDemo />
                <div className="border-b border-border/70 p-4 md:p-6">
                  <DeferredSourceCode componentName="icon-swap" fallbackSource={SWAP_USAGE} title="mic-button.tsx" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="grid border-b border-border/70 md:grid-cols-3 md:border-x">
            {NOTES.map((note) => (
              <div key={note.title} className="space-y-3 border-b border-border/70 p-4 last:border-b-0 md:border-b-0 md:border-r md:p-8 md:last:border-r-0">
                <Heading variant="small">{note.title}</Heading>
                <SubHeading variant="small">{note.description}</SubHeading>
              </div>
            ))}
          </div>
          <p className="px-4 py-6 text-center text-sm text-muted-foreground">
            Shapes from{" "}
            <a href="https://lucide.dev/license" target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
              Lucide
            </a>
            , logos from{" "}
            <a href="https://simpleicons.org" target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
              Simple Icons
            </a>
            , motion by Vengeance UI. Logos are trademarks of their owners and don&apos;t mean they endorse us.
          </p>
        </Container>
      </section>
    </>
  );
}
