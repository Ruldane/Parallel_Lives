import { describe, expect, it } from "vitest";
import { threads } from "./note";

const ends = (path: string) => {
  const points = path
    .slice(1)
    .split("L")
    .map((p) => p.split(" ").map(Number));
  return { first: points[0], last: points.at(-1), beforeLast: points.at(-2) };
};

describe("the drawn note", () => {
  const shape = { detune: -1, energy: 0.6, phase: 1.2 };

  it("starts at the key and is one curve across the fold", () => {
    const [left, right] = [threads(12, "A", shape), threads(12, "B", shape)];
    left.forEach((path, i) => {
      const [a, b] = [ends(path), ends(right[i] ?? "")];
      expect(a.first).toEqual([0, 50]);
      expect(b.first).toEqual([100, 50]);
      expect(a.last?.[1]).toBe(b.last?.[1]);
      expect(Math.abs((a.last?.[1] ?? 0) - (a.beforeLast?.[1] ?? 99))).toBeLessThan(0.4);
    });
  });

  it("hangs lower when it is flat", () => {
    const middle = (detune: number) => {
      const all = threads(48, "A", { detune, energy: 0, phase: 0 }).map((path) => ends(path).last?.[1] ?? 0);
      return all.reduce((sum, y) => sum + y, 0) / all.length;
    };
    expect(middle(0)).toBeCloseTo(50, 1);
    expect(middle(-1)).toBeGreaterThan(middle(-0.42));
  });
});
