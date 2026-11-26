"use client";

import { BotAvatar, type BotAvatarProps } from "bot-avatars";
import { type Ref, useRef } from "react";
import type { Discipline } from "./projects";

const mascots = {
  design: { type: "flower", color: "#ee9fa7", ink: "#512940" },
  engineering: { type: "ghost", color: "#84c9b7", ink: "#244d45" },
} satisfies Record<Discipline, Pick<BotAvatarProps, "type" | "color" | "ink">>;

export function FabricMascot({
  discipline,
  paused = false,
  ref,
  ...props
}: Pick<BotAvatarProps, "size" | "paused" | "onClick"> & {
  discipline: Discipline;
  ref?: Ref<HTMLCanvasElement>;
}) {
  return (
    <BotAvatar
      {...mascots[discipline]}
      {...props}
      ref={ref}
      aria-hidden="true"
      face="eyes"
      shading="fabric"
      theme="light"
      paused={paused}
      interactive={!paused}
      saturation={1.1}
      shadow={0.78}
      turn={0.42}
      jumpHeight={34}
      jumpEvery={14}
    />
  );
}

function Mascot({ discipline }: { discipline: Discipline }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  return (
    <button
      aria-label={`Make the ${discipline} bot hop`}
      data-portfolio-reveal="mascot"
      className="grid size-(--bot-size) flex-none cursor-pointer place-items-center rounded-3xl [-webkit-tap-highlight-color:transparent] [&_canvas]:pointer-events-none"
      type="button"
      onClick={() => canvas.current?.click()}
    >
      <FabricMascot
        discipline={discipline}
        ref={canvas}
        size="var(--bot-size)"
        onClick={(event) => event.stopPropagation()}
      />
    </button>
  );
}

export function Mascots({ discipline }: { discipline?: Discipline }) {
  return (
    <div className="relative z-0 mt-[clamp(0.5rem,2.3dvh,1.55rem)] -mb-5 flex min-h-[calc(var(--bot-size)+0.6rem)] translate-y-3 items-end justify-center gap-[clamp(0.25rem,1vw,0.9rem)] overflow-x-clip portfolio-mobile:-mt-[0.4rem]">
      {discipline ? (
        <Mascot discipline={discipline} />
      ) : (
        <>
          <Mascot discipline="design" />
          <Mascot discipline="engineering" />
        </>
      )}
    </div>
  );
}
