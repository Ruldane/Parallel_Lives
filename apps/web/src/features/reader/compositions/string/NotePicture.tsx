import { useContext, useEffect, useId, useMemo, useRef } from "react";
import { THREADS, threads, type Shape } from "../../../../art/note";
import type { Side } from "../../../../domain/types";
import { Key } from "./Key";
import type { Room } from "./room";
import { OnPaper } from "./useRoom";

function useDrawing(room: Room, side: Side) {
  const svg = useRef<SVGSVGElement>(null);
  const paper = useContext(OnPaper);
  useEffect(() => {
    const drawing = svg.current;
    if (paper || !drawing) return;
    const paths = drawing.querySelectorAll("path");
    const page = drawing.closest<HTMLElement>(".string");
    return room.join((frame) => {
      threads(THREADS, side, frame).forEach((d, i) => paths[i]?.setAttribute("d", d));
      page?.style.setProperty("--low", String(-frame.detune));
      page?.style.setProperty("--shake", String(frame.energy * Math.sin(frame.phase * 6)));
    });
  }, [room, side, paper]);
  return svg;
}

/** The first time a string is seen, it is still moving. */
function useFirstSight(target: React.RefObject<Element | null>, room: Room) {
  useEffect(() => {
    if (!target.current) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      room.pluck(0, 0.9);
      watcher.disconnect();
    });
    watcher.observe(target.current);
    return () => watcher.disconnect();
  }, [target, room]);
}

/** Half of a note, drawn with threads. It opens toward the fold and only closes in the other volume. */
export function NotePicture({ side, room, detune }: { side: Side; room: Room; detune: number }) {
  const ink = useId();
  const svg = useDrawing(room, side);
  useFirstSight(svg, room);
  const first = useMemo(() => {
    const rest: Shape = { detune, energy: 0, phase: 0 };
    return threads(THREADS, side, rest);
  }, [side, detune]);
  const [from, to] = side === "A" ? ["0", "100"] : ["100", "0"];
  return (
    <div className={`note end-${side}`}>
      <svg
        ref={svg}
        className="threads"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        onPointerDown={() => room.pluck(0.32)}
        onPointerEnter={() => room.pluck(0, 0.3)}
      >
        <linearGradient id={ink} gradientUnits="userSpaceOnUse" x1={from} x2={to} y1="0" y2="0">
          <stop offset="0" className="near" />
          <stop offset="0.5" className="middle" />
          <stop offset="1" className="far" />
        </linearGradient>
        {first.map((d, i) => (
          <path key={i} d={d} stroke={`url(#${ink})`} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <Key side={side} room={room} />
    </div>
  );
}
