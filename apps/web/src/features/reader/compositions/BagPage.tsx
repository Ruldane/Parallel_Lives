import { sayTime } from "../../../domain/time";
import type { PageProps } from "../ChapterPage";
import { Prose } from "../Prose";
import { tornEdge } from "./tear";

/** Half a paper bag. The torn edge faces the other volume. */
export function BagPage({ chapter, side }: PageProps) {
  return (
    <article className={`page bag half-${side}`} style={{ clipPath: tornEdge(side, 1.4) }}>
      <header>
        <p className="ticket">
          <span>{chapter.time && sayTime(chapter.time)}</span>
          <span>{chapter.mark}</span>
        </p>
        <h2>{chapter.title}</h2>
      </header>
      <div className="prose">
        <Prose blocks={chapter.blocks} side={side} />
      </div>
    </article>
  );
}
