// French typography and the torn phrase. Mirrors apps/server/src/parallel/domain/text.py.
// content/fixtures/golden.json proves that both sides print the same text.
import type { Personal, Side } from "./types";

const NBSP = "\u00a0";
const TORN_WIDTH = 16;
const SLOT = /(?:(?<![\p{L}\p{N}_])(d|qu|lorsqu|puisqu|jusqu)(e) )?\{(a|b|place)\}/giu;

export function fold(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("’", "'")
    .normalize("NFD")
    .replace(/\p{Mn}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** True before a vowel. H stays unelided, because names with a silent h cannot be told apart. */
export function elides(name: string): boolean {
  const letters = fold(name);
  if (!/^[aeiouyœæ]/.test(letters)) return false;
  return !letters.startsWith("y") || /^y[^aeiouyœæ]/.test(letters);
}

export function spacing(text: string): string {
  return text.replace(/« ?/g, "«" + NBSP).replace(/ ([»;:!?])/g, NBSP + "$1");
}

export function fill(template: string, personal: Personal): string {
  const text = template.replace(SLOT, (_, stem: string | undefined, vowel: string, key: string) => {
    const name = personal[key as "a" | "b" | "place"];
    if (!stem) return name;
    return elides(name) ? `${stem}’${name}` : `${stem}${vowel} ${name}`;
  });
  return spacing(text);
}

function wrap(phrase: string): string[] {
  const lines: string[] = [];
  for (const word of phrase.split(/\s+/).filter(Boolean)) {
    const last = lines.at(-1);
    if (last && [...last].length + 1 + [...word].length <= TORN_WIDTH)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** The half of every line held by one side. */
export function tear(phrase: string, side: Side): string[] {
  return wrap(phrase.normalize("NFC")).map((line) => {
    const letters = [...line];
    const cut = Math.ceil(letters.length / 2);
    return (side === "A" ? letters.slice(0, cut) : letters.slice(cut)).join("");
  });
}
