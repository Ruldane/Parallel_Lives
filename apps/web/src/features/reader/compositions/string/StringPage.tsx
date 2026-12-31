import { useContext } from "react";
import { PITCH } from "../../../../art/note";
import { sayTime } from "../../../../domain/time";
import type { PageProps } from "../../ChapterPage";
import { Prose } from "../../Prose";
import { HangingTitle } from "./HangingTitle";
import { NotePicture } from "./NotePicture";
import { OnPaper, useRoom } from "./useRoom";
import "./string.css";

/** The page is an instrument: a note that can be seen, heard and turned, and that someone else is holding. */
export function StringPage({ chapter, side }: PageProps) {
  const detune = PITCH[chapter.mark ?? ""] ?? 0;
  const room = useRoom(detune);
  const paper = useContext(OnPaper);
  return (
    <article
      className={`page string end-${side}`}
      style={{ "--low": -detune, "--shake": 0 } as React.CSSProperties}
    >
      <NotePicture side={side} room={room} detune={detune} />
      <header>
        <HangingTitle text={chapter.title} />
        <p className="pitch">
          {chapter.time && <span>{sayTime(chapter.time)}</span>}
          {chapter.mark && <span>la {chapter.mark}</span>}
          {!paper && (
            <button type="button" onClick={() => room.pluck(0.32)}>
              Écouter le la
            </button>
          )}
        </p>
      </header>
      <div className="prose">
        <Prose blocks={chapter.blocks} side={side} />
      </div>
    </article>
  );
}
