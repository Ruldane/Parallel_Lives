import { sayTime } from "../../../domain/time";
import type { PageProps } from "../ChapterPage";
import { Prose } from "../Prose";
import { HalfString } from "./HalfString";

/** One end of a piano string, held by one key. The string leaves the page toward the other volume. */
export function StringPage({ chapter, side }: PageProps) {
  return (
    <article className={`page string end-${side}`}>
      <HalfString side={side} pitch={chapter.mark} />
      <header>
        <h2>{chapter.title}</h2>
        <p className="pitch">
          {chapter.time && <span>{sayTime(chapter.time)}</span>}
          {chapter.mark && <span>la {chapter.mark}</span>}
        </p>
      </header>
      <div className="prose">
        <Prose blocks={chapter.blocks} side={side} />
      </div>
    </article>
  );
}
