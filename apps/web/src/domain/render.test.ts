import golden from "@content/fixtures/golden.json";
import { describe, expect, it } from "vitest";
import { SAMPLE, STORIES, storyById } from "./catalog";
import { clockReading, renderCoda, renderVolume } from "./render";
import { elides, tear } from "./text";

describe("the browser prints the same text as the server", () => {
  for (const { story, personal, A, B, coda } of golden) {
    it(`story ${story} for ${personal.a} and ${personal.b}`, () => {
      expect(renderVolume(storyById(story), personal, "A")).toEqual(A);
      expect(renderVolume(storyById(story), personal, "B")).toEqual(B);
      expect(renderCoda(storyById(story), personal)).toEqual(coda);
    });
  }
});

describe("the two clocks", () => {
  it("disagree at the end and are both right", () => {
    expect(clockReading(storyById(1), "A", "23:04")).toMatchObject({ reading: "23:00", stopped: true });
    expect(clockReading(storyById(1), "B", "23:04")).toMatchObject({ reading: "23:04", stopped: false });
  });
});

describe("the catalog", () => {
  it("keeps 51 stories with stable numbers", () => {
    expect(STORIES.map((s) => s.id)).toEqual(Array.from({ length: 51 }, (_, i) => i + 1));
  });
  it("leaves no placeholder in any text", () => {
    const all = STORIES.map((s) => [renderVolume(s, SAMPLE, "A"), renderVolume(s, SAMPLE, "B")]);
    expect(JSON.stringify(all.map((v) => v.map((x) => x.chapters)))).not.toMatch(/\{(a|b|place|tale)\}/);
  });
});

describe("text details", () => {
  it.each([
    ["Yves", true],
    ["Yann", false],
    ["Hugo", false],
    ["Œdipe", true],
  ])("elides before %s: %s", (name, expected) => expect(elides(name)).toBe(expected));
  it("tears a phrase that both halves rebuild", () => {
    const [a, b] = [tear(SAMPLE.phrase, "A"), tear(SAMPLE.phrase, "B")];
    expect(a.map((half, i) => half + b[i]).join(" ")).toBe(SAMPLE.phrase);
  });
});
