import type { Mark } from "./shapes";

export type Palette = { ink: string; foil: string; paper: string; other: string };

const MARK = /^(ink|foil|paper|other)(?:\/([\d.]+))?(?:@(-?[\d.]+))?(?:\*([\d.]+))?(~)?$/;

export function parse(mark: Mark) {
  const cut = mark.indexOf(" ");
  const [, color, line, turn, scale, mirror] = MARK.exec(mark.slice(0, cut)) ?? [];
  if (!color) throw new Error(`Unknown mark: ${mark.slice(0, 20)}`);
  return {
    color: color as keyof Palette,
    line: line ? Number(line) : 0,
    turn: (Number(turn ?? 0) * Math.PI) / 180,
    scale: Number(scale ?? 1),
    mirror: Boolean(mirror),
    path: mark.slice(cut + 1),
  };
}

/** Paints a drawing in a square whose center is (x, y). */
export function paint(
  context: CanvasRenderingContext2D,
  marks: Mark[],
  palette: Palette,
  { x, y, size }: { x: number; y: number; size: number },
): void {
  for (const mark of marks.map(parse)) {
    context.save();
    context.translate(x, y);
    context.rotate(mark.turn);
    const unit = (size / 100) * mark.scale;
    context.scale(mark.mirror ? -unit : unit, unit);
    context.translate(-50, -50);
    const path = new Path2D(mark.path);
    context.lineJoin = "round";
    context.fillStyle = context.strokeStyle = palette[mark.color];
    if (mark.line) {
      context.lineWidth = mark.line;
      context.stroke(path);
    } else context.fill(path);
    context.restore();
  }
}
