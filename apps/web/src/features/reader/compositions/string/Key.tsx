import { useContext, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Side } from "../../../../domain/types";
import type { Room } from "./room";
import { OnPaper } from "./useRoom";

const STEPS: Record<string, number> = { ArrowUp: 0.1, ArrowRight: 0.1, ArrowDown: -0.1, ArrowLeft: -0.1 };
const REST = { A: -52, B: 214 };

function spoken(detune: number): string {
  if (Math.abs(detune) < 0.08) return "la juste";
  if (detune > 0) return "la trop haut";
  return detune < -0.7 ? "la trop bas" : "la un peu bas";
}

/** The tuner owns a fine lever with a boxwood handle. The other key is a plain flea market crank. */
function Drawing({ side }: { side: Side }) {
  return (
    <svg viewBox="-70 -70 140 140" aria-hidden="true">
      <g className="turning-part">
        {side === "A" ? (
          <>
            <path d="M0 0H28" className="shaft" />
            <path d="M26 -5C34 -11 52 -10 60 -5 64 -2 64 2 60 5 52 10 34 11 26 5Z" className="handle" />
            <path d="M38 -8.6V8.6M42 -9V9" className="ring" />
          </>
        ) : (
          <path d="M-40 0H40" className="crank" />
        )}
        <circle r="12" className="pin" />
        <path d="M-5 -5H5V5H-5Z" className="square" />
      </g>
    </svg>
  );
}

function angleOf(event: PointerEvent<HTMLElement>): number {
  const box = event.currentTarget.getBoundingClientRect();
  const [x, y] = [event.clientX - box.x - box.width / 2, event.clientY - box.y - box.height / 2];
  return Math.atan2(y, x);
}

export function Key({ side, room }: { side: Side; room: Room }) {
  const paper = useContext(OnPaper);
  const [state, setState] = useState({ turn: 0, detune: 0 });
  const grip = useRef<{ angle: number; turn: number } | null>(null);
  useEffect(
    () => room.join(({ turns, detune }) => setState({ turn: turns[side], detune: +detune.toFixed(2) })),
    [room, side],
  );
  const style = { "--angle": `${REST[side] + state.turn * 80}deg` } as React.CSSProperties;
  if (paper)
    return (
      <div className="key" style={style}>
        <Drawing side={side} />
      </div>
    );
  const press = (event: KeyboardEvent) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    event.stopPropagation();
    room.turn(side, state.turn + step);
  };
  const move = (event: PointerEvent<HTMLElement>) => {
    if (!grip.current) return;
    let swing = angleOf(event) - grip.current.angle;
    if (Math.abs(swing) > Math.PI) swing -= Math.sign(swing) * 2 * Math.PI;
    room.turn(side, grip.current.turn + swing / 1.4);
  };
  return (
    <div
      className="key"
      style={style}
      role="slider"
      tabIndex={0}
      aria-label="Tourner la clé"
      aria-valuemin={-100}
      aria-valuemax={100}
      aria-valuenow={Math.round(state.turn * 100)}
      aria-valuetext={spoken(state.detune)}
      onKeyDown={press}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        grip.current = { angle: angleOf(event), turn: state.turn };
      }}
      onPointerMove={move}
      onPointerUp={() => (grip.current = null)}
      onPointerCancel={() => (grip.current = null)}
    >
      <Drawing side={side} />
    </div>
  );
}
