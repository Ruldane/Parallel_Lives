import type { Side } from "../../../domain/types";

/** Half of every line, pushed against the tear. Read alone, it means nothing. */
export function TornHalf({ lines, side }: { lines: string[]; side: Side }) {
  return (
    <div className={`torn-half half-${side}`} data-testid="torn">
      <span className="sr-only">Moitié de phrase écrite au feutre :</span>
      {lines.map((line, index) => (
        <span key={index}>{line || "\u00a0"}</span>
      ))}
    </div>
  );
}
