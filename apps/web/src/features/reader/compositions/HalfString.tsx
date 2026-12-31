import type { Side } from "../../../domain/types";

/** How far the string hangs, from the word a tuner would use. An unknown word leaves it straight. */
const SLACK: Record<string, number> = { "un peu bas": 26, juste: 0, "trop bas": 74 };

/** The tuner owns a fine lever with a boxwood handle. The other one is a plain flea market crank. */
function Key({ side }: { side: Side }) {
  return (
    <svg className="key" viewBox="-60 -60 120 120">
      {side === "A" ? (
        <g transform="rotate(-52)">
          <path d="M0 0H26" className="shaft" />
          <path d="M24 -5C32 -10 48 -9 54 -4 57 -1 57 1 54 4 48 9 32 10 24 5Z" className="handle" />
        </g>
      ) : (
        <path d="M-34 -22 34 22" className="crank" />
      )}
      <circle r="11" className="pin" />
      <path d="M-4.5 -4.5h9v9h-9z" className="square" />
    </svg>
  );
}

/** Half of the curve of one hanging string. Its lowest point is where the two volumes meet. */
export function HalfString({ side, pitch }: { side: Side; pitch?: string | null }) {
  const slack = SLACK[pitch ?? ""] ?? 0;
  const curve =
    side === "A" ? `M0 2Q50 ${2 + slack} 100 ${2 + slack}` : `M100 2Q50 ${2 + slack} 0 ${2 + slack}`;
  return (
    <div className={`half-string end-${side}`} data-slack={slack} aria-hidden="true">
      <Key side={side} />
      <svg className="wire" viewBox="0 0 100 80" preserveAspectRatio="none">
        <path d={curve} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
