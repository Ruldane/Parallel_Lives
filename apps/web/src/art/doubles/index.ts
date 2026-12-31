import { FAMILY_GOTHIC } from "./family-gothic";
import { POLAR_SCIENCE } from "./polar-science";
import { ROMANCE_FANTASY } from "./romance-fantasy";
import { SEA_COMEDY } from "./sea-comedy";
import type { Double } from "./shapes";
import { TIME_CHILDREN } from "./time-children";

export type { Double, Mark } from "./shapes";

/** One double picture per library story, by story number. */
export const DOUBLES: Record<number, Double> = {
  ...ROMANCE_FANTASY,
  ...POLAR_SCIENCE,
  ...SEA_COMEDY,
  ...FAMILY_GOTHIC,
  ...TIME_CHILDREN,
};

/** Private stories have no picture of their own. They borrow one from their collection. */
export function doubleOf(id: number | null, collection: number): Double {
  const found = DOUBLES[id ?? 0] ?? DOUBLES[collection * 5 + 1];
  if (!found) throw new Error("This collection has no picture");
  return found;
}

/** What each book sees. A private story says nothing: its picture is only borrowed. */
export function namesOf(id: number | null): Double["names"] | null {
  return DOUBLES[id ?? 0]?.names ?? null;
}
