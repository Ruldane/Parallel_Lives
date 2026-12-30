import type { Personal } from "./types";

/** Same limits as the server. */
export const LIMITS: Record<keyof Personal, number> = {
  a: 22,
  b: 22,
  place: 36,
  phrase: 75,
  memory: 135,
};

/** Braces would be read as a slot of the story. */
export function cleanInput(value: string): string {
  return value.replace(/[{}\r\n]/g, "");
}

/** What prevents a gift from being created, in the words shown to the buyer. */
export function problemWith(personal: Personal): string | null {
  const empty = Object.values(personal).some((value) => !value.trim());
  if (empty) return "Remplissez les deux prénoms, le lieu, la phrase et le souvenir.";
  if (personal.a.trim().toLowerCase() === personal.b.trim().toLowerCase())
    return "Les deux prénoms sont identiques. Ajoutez une initiale à l’un des deux.";
  return null;
}
