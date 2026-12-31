/**
 * A pleated picture: each pleat has one face turned to the left and one turned to the right.
 * From the left, the reader sees the first picture. From the right, the second one.
 */

/** How strongly the sheet curves around the reader, and how far a step to the side turns it. */
const CURVE = 2.4;
const STEP = CURVE + 1.2;

/**
 * Part of a pleat covered by its right face, from 0 to 1.
 * `view` is where the reader stands and `x` where the pleat is, both from 0 (left) to 1 (right).
 * In front of the middle, the left half shows volume I and the right half volume II.
 */
export function rightFace(view: number, x: number): number {
  return Math.min(1, Math.max(0, 0.5 + (view - 0.5) * STEP + (x - 0.5) * CURVE));
}

/** An even number of pleats keeps the fold in the exact middle. A small sheet has finer pleats. */
export function pleatCount(width: number, widest: number): number {
  const pleat = Math.min(widest, Math.max(14, width / 18));
  return Math.max(4, 2 * Math.round(width / pleat / 2));
}
