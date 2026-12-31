import { useEffect, useRef } from "react";
import { printObject, printPaper } from "../../art/pleats/print";
import { Sheet } from "../../art/pleats/Sheet";
import type { StoryCard } from "../../domain/types";
import { useWall } from "./wall";

export function DoublePicture({ story, large }: { story: StoryCard; large: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wall = useWall();
  useEffect(() => {
    if (!canvas.current) return;
    const sheet = new Sheet(
      canvas.current,
      (context, side, width, height) => {
        printPaper(context, story, side, width, height);
        const place = { x: width / 2, y: height / 2, size: Math.min(width, height) * 0.8 };
        printObject(context, story, side, place);
      },
      { pleat: large ? 26 : 20, density: 1.5 },
    );
    const size = new ResizeObserver(() => canvas.current?.width && sheet.refit());
    size.observe(canvas.current);
    const takeDown = wall.hang(sheet);
    return () => {
      size.disconnect();
      takeDown();
    };
  }, [story, large, wall]);
  return <canvas ref={canvas} aria-hidden="true" />;
}
