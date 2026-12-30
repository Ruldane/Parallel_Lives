// One torn profile. Volume I has it on the right, volume II on the left, so the two pages fit.
const PROFILE = [0, 9, 4, 13, 7, 2, 11, 16, 8, 12, 3, 6, 14, 10, 1, 8, 15, 5, 9, 2, 12, 7, 14, 4, 0];

/** `depth` is the width of the torn strip in pixels. */
export function tornEdge(side: "A" | "B", depth = 1): string {
  const last = PROFILE.length - 1;
  const steps = PROFILE.map((bite, i) => {
    const y = `${((i / last) * 100).toFixed(2)}%`;
    return side === "A" ? `calc(100% - ${bite * depth}px) ${y}` : `${(16 - bite) * depth}px ${y}`;
  });
  const outer = side === "A" ? ["0 0", ...steps, "0 100%"] : ["100% 0", ...steps, "100% 100%"];
  return `polygon(${outer.join(", ")})`;
}
