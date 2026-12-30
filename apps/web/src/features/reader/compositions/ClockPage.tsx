import type { PageProps } from "../ChapterPage";
import { Prose } from "../Prose";
import { ClockFace } from "./ClockFace";

export function ClockPage({ chapter, side }: PageProps) {
  return (
    <article className="page clocks">
      <header>
        {chapter.clock && <ClockFace face={chapter.clock} />}
        <h2>{chapter.title}</h2>
      </header>
      <div className="prose">
        <Prose blocks={chapter.blocks} side={side} />
      </div>
    </article>
  );
}
