import type { Side } from "../domain/types";
import { threads } from "./note";

const FOIL = { detune: -0.8, energy: 0, phase: 0.55 };

/** Gold threads that leave one cover and arrive on the other. Alone, a cover holds half of the drawing. */
export function FoilString({ side }: { side: Side }) {
  return (
    <svg className="foil-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {threads(64, side, FOIL).map((path, i) => (
        <path key={i} d={path} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
