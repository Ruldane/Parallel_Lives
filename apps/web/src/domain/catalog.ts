// The public fictions. They ship with the interface, so the studio works without a network.
import excerpt from "@content/excerpt.json";
import sample from "@content/sample.json";
import seeds from "@content/stories.json";
import valse from "@content/stories/001-la-valse-des-heures.json";
import croissant from "@content/stories/027-le-dernier-croissant.json";
import piano from "@content/stories/051-le-la-du-quatrieme.json";
import type { Block, Personal, Scene, Side, Story } from "./types";

type Seed = (typeof seeds)[number];

export const SAMPLE: Personal = sample;
const novellas = new Map([valse, croissant, piano].map((s) => [s.id, s as unknown as Story]));

function scene(seed: Seed, side: Side): Scene {
  const tale = side === "A" ? seed.left : seed.right;
  const blocks = excerpt[side].map((b) => (b === "{tale}" ? tale : b)) as Block[];
  return { title: excerpt.titles[seed.collection]?.[side === "A" ? 0 : 1] ?? "", blocks };
}

function fromSeed(seed: Seed): Story {
  return {
    id: seed.id,
    collection: seed.collection,
    title: seed.title,
    event: seed.event,
    presentation: "letter",
    scenes: [{ A: scene(seed, "A"), B: scene(seed, "B") }],
    coda: [seed.joint],
  };
}

export const STORIES: Story[] = seeds.map((seed) => novellas.get(seed.id) ?? fromSeed(seed));
export const COLLECTIONS: string[] = [...new Set(seeds.map((seed) => seed.genre))];

export function storyById(id: number): Story {
  const story = STORIES[id - 1] ?? STORIES[0];
  if (!story) throw new Error("The catalog is empty");
  return story;
}

export function isComplete(story: Story): boolean {
  return story.scenes.length > 1;
}
