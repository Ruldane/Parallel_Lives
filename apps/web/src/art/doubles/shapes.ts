/**
 * A drawing is a list of marks in a 100 by 100 square, painted in order: "color path".
 * Colors: ink (the shape), foil (details on the ink), paper (holes), other (an accent from the other book).
 * "ink/3" draws a line of width 3. "@30" turns the mark, "*0.8" shrinks it and "~" mirrors it, around the center.
 */
export type Mark = string;

/** The same outline read twice. Volume I sees the first object, volume II the second. */
export type Double = { names: [string, string]; A: Mark[]; B: Mark[] };

export const c = (x: number, y: number, r: number) => e(x, y, r, r);
export const e = (x: number, y: number, rx: number, ry: number) =>
  `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`;
export const r = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

export const times = <T>(count: number, make: (index: number) => T): T[] =>
  Array.from({ length: count }, (_, index) => make(index));

/** Repeats a mark around the center. */
export function spin(count: number, color: string, path: string, start = 0): Mark[] {
  return times(count, (i) => `${color}@${(start + (i * 360) / count).toFixed(1)} ${path}`);
}

/** The mark and its reflection. */
export const both = (color: string, path: string): Mark[] => [`${color} ${path}`, `${color}~ ${path}`];

export function spiral(turns: number, from: number, to: number): string {
  const points = times(turns * 24 + 1, (i) => {
    const angle = (i / 24) * 2 * Math.PI;
    const radius = from + ((to - from) * i) / (turns * 24);
    return `${(50 + radius * Math.cos(angle)).toFixed(1)} ${(50 + radius * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}
