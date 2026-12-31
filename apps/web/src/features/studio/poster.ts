import { namesOf } from "../../art/doubles";
import { paletteOf, printObject, printPaper } from "../../art/pleats/print";
import type { Print } from "../../art/pleats/Sheet";
import type { Personal, Side, StoryCard } from "../../domain/types";

const SERIF = '"Cormorant Garamond", Georgia, serif';
export const FACES = [`600 80px ${SERIF}`, `italic 600 80px ${SERIF}`];

type Zone = { from: number; to: number; middle: number; tall: number; align: "left" | "right" };

/** Words as large as the space beside the picture allows. */
function printWords(context: CanvasRenderingContext2D, lines: string[], zone: Zone, italic: boolean): void {
  const face = (size: number) => `${italic ? "italic " : ""}600 ${size}px ${SERIF}`;
  context.font = face(100);
  const widest = Math.max(...lines.map((line) => context.measureText(line).width));
  const size = Math.min(zone.tall, ((zone.to - zone.from) / widest) * 100);
  context.font = face(size);
  context.textAlign = zone.align;
  context.textBaseline = "middle";
  const step = size * 0.92;
  const top = zone.middle - (step * (lines.length - 1)) / 2;
  lines.forEach((line, i) =>
    context.fillText(line, zone.align === "left" ? zone.from : zone.to, top + i * step),
  );
}

export function sight(personal: Personal, story: StoryCard, side: Side): string[] {
  const names = namesOf(story.id ?? null);
  if (!names) return [];
  const [who, what] = side === "A" ? [personal.a, names[0]] : [personal.b, names[1]];
  return [`${who.trim() || "Quelqu’un"} voit`, `${what}.`];
}

/** The two pictures of the opening. Each one also carries half of the sentence. */
export function poster(story: StoryCard, personal: Personal): Print {
  return (context, side, width, height) => {
    printPaper(context, story, side, width, height);
    const wide = width > 700;
    const size = wide ? Math.min(height * 0.8, width * 0.36) : Math.min(height * 0.84, width * 0.84);
    printObject(context, story, side, { x: width / 2, y: height / 2, size });
    if (!wide) return;
    const edge = width * 0.045;
    const inner = width / 2 - size * 0.56;
    const left: Zone = { from: edge, to: inner, middle: height / 2, tall: height * 0.2, align: "left" };
    const right: Zone = { ...left, from: width - inner, to: width - edge, align: "right" };
    context.fillStyle = paletteOf(story, side).ink;
    const [claim, seen] = side === "A" ? [left, right] : [right, left];
    printWords(context, side === "A" ? ["Une", "histoire."] : ["Deux", "regards."], claim, false);
    const lines = sight(personal, story, side);
    if (lines.length) printWords(context, lines, { ...seen, tall: height * 0.09 }, true);
  };
}
