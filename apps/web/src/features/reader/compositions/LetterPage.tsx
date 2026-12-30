import { sayTime } from "../../../domain/time";
import type { PageProps } from "../ChapterPage";
import { Prose } from "../Prose";

export function LetterPage({ chapter, side }: PageProps) {
  return (
    <article className="page letter">
      <header>
        {chapter.time && <p className="when">{sayTime(chapter.time)}</p>}
        <h2>{chapter.title}</h2>
      </header>
      <div className="prose">
        <Prose blocks={chapter.blocks} side={side} />
      </div>
    </article>
  );
}
