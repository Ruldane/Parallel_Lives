import type { components } from "../api/schema";

type Schemas = components["schemas"];

export type Side = "A" | "B";
export const SIDES: readonly [Side, Side] = ["A", "B"];

export type Personal = Schemas["Personal"];
export type Story = Schemas["Story"];
export type Scene = Schemas["Scene"];
export type Volume = Schemas["Volume"];
export type Chapter = Schemas["Chapter"];
export type Rendered = Schemas["Rendered"];
export type StoryCard = Schemas["StoryCard"];
export type ClockFace = Schemas["ClockFace"];

export type Block = Scene["blocks"][number];

export function other(side: Side): Side {
  return side === "A" ? "B" : "A";
}
