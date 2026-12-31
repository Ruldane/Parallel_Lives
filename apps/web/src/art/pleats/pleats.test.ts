import { describe, expect, it } from "vitest";
import { STORIES } from "../../domain/catalog";
import { DOUBLES, namesOf } from "../doubles";
import { parse } from "../doubles/paint";
import { pleatCount, rightFace } from "./geometry";

const PLACES = [0, 0.25, 0.5, 0.75, 1];

describe("the pleated paper", () => {
  it("shows a single picture from each side", () => {
    expect(PLACES.map((x) => rightFace(0, x))).toEqual([0, 0, 0, 0, 0]);
    expect(PLACES.map((x) => rightFace(1, x))).toEqual([1, 1, 1, 1, 1]);
  });

  it("shows one half of each from the middle", () => {
    expect(rightFace(0.5, 0.1)).toBe(0);
    expect(rightFace(0.5, 0.5)).toBe(0.5);
    expect(rightFace(0.5, 0.9)).toBe(1);
  });

  it("keeps the fold between two pleats", () => {
    for (const width of [280, 333, 1000, 1440]) expect(pleatCount(width, 30) % 2).toBe(0);
  });
});

describe("the double pictures", () => {
  it("leaves private stories without a borrowed meaning", () => {
    expect(namesOf(null)).toBeNull();
    expect(namesOf(999)).toBeNull();
  });

  it("gives every story its own pair", () => {
    const pairs = STORIES.map((story) => DOUBLES[story.id ?? 0]?.names.join(" / "));
    expect(pairs).not.toContain(undefined);
    expect(new Set(pairs).size).toBe(STORIES.length);
  });

  it("uses only marks that can be painted", () => {
    for (const { names, A, B } of Object.values(DOUBLES)) {
      expect(names[0]).not.toBe(names[1]);
      for (const mark of [...A, ...B]) expect(parse(mark).path).toMatch(/^M[-\d.]+[ ,][-\d.]+[^NaN]*$/);
    }
  });
});
