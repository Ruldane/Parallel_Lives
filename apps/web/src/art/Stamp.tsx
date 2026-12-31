import { useId } from "react";
import type { Side } from "../domain/types";
import { DOUBLES } from "./doubles";
import { parse, type Palette } from "./doubles/paint";

type Layer = "ink" | "other";
type Shape = ReturnType<typeof parse>;

/** In a layer, its own marks are stamped and every other mark cuts a hole in what is under it. */
function Cut({ shape, layer }: { shape: Shape; layer: Layer }) {
  const tone = shape.color === (layer as keyof Palette) ? "#fff" : "#000";
  const size = shape.scale;
  const turn = `translate(50 50) rotate(${shape.turn}) scale(${shape.mirror ? -size : size} ${size}) translate(-50 -50)`;
  const paint = shape.line ? { fill: "none", stroke: tone, strokeWidth: shape.line } : { fill: tone };
  return <path d={shape.path} transform={turn} strokeLinejoin="round" {...paint} />;
}

/** The picture of one book, cut in gold leaf. The cloth of the cover shows through the holes. */
export function Stamp({ id, side }: { id: number; side: Side }) {
  const name = useId();
  const shapes = DOUBLES[id]?.[side].map(parse) ?? [];
  const leaf = { x: -12, y: -12, width: 124, height: 124 };
  // The mask is wider than the leaf and black at its edge, so a PDF viewer draws no hairline around the picture.
  const area = { x: -20, y: -20, width: 140, height: 140 };
  const layers: Layer[] = shapes.some(({ color }) => color === "other") ? ["ink", "other"] : ["ink"];
  return (
    <svg className="double" viewBox="0 0 100 100" aria-hidden="true">
      {layers.map((layer) => (
        <g key={layer}>
          <mask id={`${name}-${layer}`} maskUnits="userSpaceOnUse" {...area}>
            <rect {...area} fill="#000" />
            {shapes.map((shape, i) => (
              <Cut key={i} shape={shape} layer={layer} />
            ))}
          </mask>
          <rect {...leaf} className={`leaf-${layer}`} mask={`url(#${name}-${layer})`} />
        </g>
      ))}
    </svg>
  );
}
