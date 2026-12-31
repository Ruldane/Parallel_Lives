import type { Side, StoryCard } from "../../domain/types";
import { papers } from "../collections";
import { inksOf } from "../Cover";
import { doubleOf } from "../doubles";
import { paint, type Palette } from "../doubles/paint";

/** Moves a color toward white. */
function lighter(hex: string, part: number): string {
  const channels = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return `rgb(${channels.map((value) => Math.round(value + (255 - value) * part)).join(" ")})`;
}

/** Each picture uses the ink of its own book, and one touch of the other. */
export function paletteOf(story: StoryCard, side: Side): Palette {
  const inks = inksOf(story);
  const [left, right] = papers[story.collection] ?? ["#d3e3db", "#f1d6d4"];
  return {
    ink: inks[side],
    foil: inks.foil,
    paper: side === "A" ? left : right,
    other: lighter(side === "A" ? inks.B : inks.A, 0.24),
  };
}

export function printObject(
  context: CanvasRenderingContext2D,
  story: StoryCard,
  side: Side,
  place: { x: number; y: number; size: number },
): void {
  paint(context, doubleOf(story.id ?? null, story.collection)[side], paletteOf(story, side), place);
}

export function printPaper(
  context: CanvasRenderingContext2D,
  story: StoryCard,
  side: Side,
  width: number,
  height: number,
): void {
  context.fillStyle = paletteOf(story, side).paper;
  context.fillRect(0, 0, width, height);
}
