import type { Rendered, Side } from "../../domain/types";
import { TornHalf } from "./compositions/TornHalf";

/** Blocks in order. Real words from the readers never look like the fiction around them. */
export function Prose({ blocks, side }: { blocks: Rendered[]; side: Side }) {
  return blocks.map((block, index) => {
    if (block.kind === "torn") return <TornHalf key={index} lines={block.lines ?? []} side={side} />;
    if (block.kind === "quote")
      return (
        <blockquote key={index} className="own-words">
          {block.text}
        </blockquote>
      );
    return <p key={index}>{block.text}</p>;
  });
}
