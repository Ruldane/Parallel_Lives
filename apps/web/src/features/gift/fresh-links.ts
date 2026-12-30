// Links are shown once, right after creation. They stay in memory and leave with the tab.
import type { CreatedGift } from "../../api/client";

const fresh = new Map<string, Partial<Record<"A" | "B", string>>>();

export function keepLinks({ links }: CreatedGift) {
  fresh.set(links.owner, { A: links.A, B: links.B });
}

export function linksOf(owner: string): Partial<Record<"A" | "B", string>> {
  return fresh.get(owner) ?? {};
}

export function renewLink(owner: string, side: "A" | "B", token: string) {
  fresh.set(owner, { ...linksOf(owner), [side]: token });
}
