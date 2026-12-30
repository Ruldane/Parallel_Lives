import { fill, spacing, tear } from "./text";
import type { Block, Chapter, ClockFace, Personal, Rendered, Side, Story, StoryCard, Volume } from "./types";

/** What this narrator's clock shows at a given moment. */
export function clockReading(story: Story, side: Side, time?: string | null): ClockFace | null {
  const clock = story.canon?.clocks?.find((c) => c.seen_by === side);
  if (!clock || !time) return null;
  const stopped = Boolean(clock.stops_at && time >= clock.stops_at);
  return { name: clock.name, reading: stopped && clock.stops_at ? clock.stops_at : time, stopped };
}

export function card(story: Story): StoryCard {
  const { collection, title, event } = story;
  return {
    id: story.id ?? null,
    collection,
    title,
    event,
    presentation: story.presentation ?? "letter",
    cover: story.cover ?? null,
  };
}

function block(source: Block, personal: Personal, side: Side): Rendered {
  if (typeof source === "string") return { kind: "text", text: fill(source, personal), lines: [] };
  if ("torn" in source) return { kind: "torn", text: "", lines: tear(personal.phrase, side) };
  return { kind: "quote", text: spacing(personal[source.quote]), lines: [] };
}

export function renderVolume(story: Story, personal: Personal, side: Side): Volume {
  const chapters: Chapter[] = story.scenes.map((pair) => {
    const scene = pair[side];
    return {
      title: fill(scene.title, personal),
      time: scene.time ?? null,
      mark: scene.mark ?? null,
      clock: clockReading(story, side, scene.time),
      blocks: scene.blocks.map((b) => block(b, personal, side)),
    };
  });
  const [narrator, companion] = side === "A" ? [personal.a, personal.b] : [personal.b, personal.a];
  return { story: card(story), side, narrator, other: companion, place: personal.place, chapters };
}

export function renderCoda(story: Story, personal: Personal): Rendered[] {
  return story.coda.map((b) => block(b, personal, "A"));
}
