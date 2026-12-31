import type { Side } from "../domain/types";

/** What the string is doing. `detune` is 0 when the note is true, -1 when it is badly flat. */
export type Shape = { detune: number; energy: number; phase: number };

/** From the word a tuner would use. An unknown word gives a true note. */
export const PITCH: Record<string, number> = { "un peu bas": -0.42, juste: 0, "trop bas": -1 };

/** Threads of a page. A quarter step keeps the way up and the way down apart when the note is true. */
export const THREADS = 52;
const POINTS = 44;

/**
 * Height of one thread, from the key (u = 0) to the fold (u = 1).
 * Only odd harmonics: each is flat at the fold, so the other volume continues it exactly.
 * A true note is one clean wave. A flat one is several waves that disagree, as a tuner hears it.
 */
function height(u: number, turn: number, { detune, energy, phase }: Shape): number {
  const wave = (n: number) => Math.sin((n * Math.PI * u) / 2);
  const wrong = Math.min(1.3, Math.abs(detune));
  const angle = turn + phase;
  const swell = 1 + 0.3 * energy * Math.sin(phase * 2.3);
  const pure = (1 - 0.34 * wrong) * Math.cos(angle) * wave(1) + 0.13 * Math.cos(3 * angle) * wave(3);
  const beats = 0.46 * Math.sin(2 * angle + 0.7) * wave(3) + 0.2 * Math.cos(3 * angle + 1.9) * wave(5);
  return 42 * swell * (pure + wrong * beats) - 9 * detune * u * (2 - u);
}

/** One path per thread, in a 100 by 100 box that the page stretches. */
export function threads(count: number, side: Side, shape: Shape): string[] {
  return Array.from({ length: count }, (_, thread) => {
    const turn = (2 * Math.PI * (thread + 0.25)) / count;
    const points = Array.from({ length: POINTS + 1 }, (_, step) => {
      const u = step / POINTS;
      const x = (side === "A" ? u : 1 - u) * 100;
      return `${x.toFixed(2)} ${(50 + height(u, turn, shape)).toFixed(2)}`;
    });
    return `M${points.join("L")}`;
  });
}
