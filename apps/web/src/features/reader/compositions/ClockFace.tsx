import type { ClockFace as Face } from "../../../domain/types";
import { hoursMinutes, sayTime } from "../../../domain/time";

const NUMERALS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

function Dial() {
  return (
    <>
      <circle cx="100" cy="100" r="96" className="rim" />
      <circle cx="100" cy="100" r="88" />
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} d={i % 5 ? "M100 12v4" : "M100 12v9"} transform={`rotate(${i * 6} 100 100)`} />
      ))}
      {NUMERALS.map((numeral, i) => (
        <text key={numeral} transform={`rotate(${i * 30} 100 100)`} x="100" y="38">
          {numeral}
        </text>
      ))}
    </>
  );
}

/** The ballroom clock stops, the railway clock does not. Alone, each one looks normal. */
export function ClockFace({ face }: { face: Face }) {
  const [hours, minutes] = hoursMinutes(face.reading);
  return (
    <figure className={face.stopped ? "clock stopped" : "clock"} data-reading={face.reading}>
      <svg viewBox="0 0 200 200" role="img" aria-label={`${face.name} : ${sayTime(face.reading)}`}>
        <Dial />
        <path
          className="hand hour"
          d="M100 108V56"
          style={{ rotate: `${(hours % 12) * 30 + minutes / 2}deg` }}
        />
        <path className="hand" d="M100 112V26" style={{ rotate: `${minutes * 6}deg` }} />
        <circle cx="100" cy="100" r="5" className="pin" />
      </svg>
      <figcaption>
        {face.name}
        <strong>{sayTime(face.reading)}</strong>
      </figcaption>
    </figure>
  );
}
