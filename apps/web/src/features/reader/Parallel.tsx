import type { Rendered, Volume } from "../../domain/types";
import { ChapterPage } from "./ChapterPage";
import { Coda } from "./Coda";
import { SharedScene } from "./compositions/string/SharedScene";
import "./pages.css";
import "./parallel.css";

/** Both books on the same line, minute by minute, then the common ending. */
export function Parallel({ A, B, coda }: { A: Volume; B: Volume; coda: Rendered[] }) {
  return (
    <div className="parallel">
      <div className="names">
        <p className="side-A">{A.narrator}</p>
        <p className="side-B">{B.narrator}</p>
      </div>
      {A.chapters.map((chapter, index) => {
        const answer = B.chapters[index];
        return (
          <SharedScene chapter={chapter} key={index}>
            <section className="minute" aria-label={`Scène ${index + 1}`}>
              <div className="voice side-A">
                <p className="voice-name">{A.narrator}</p>
                <ChapterPage story={A.story} chapter={chapter} side="A" number={index + 1} />
              </div>
              {answer && (
                <div className="voice side-B">
                  <p className="voice-name">{B.narrator}</p>
                  <ChapterPage story={B.story} chapter={answer} side="B" number={index + 1} />
                </div>
              )}
            </section>
          </SharedScene>
        );
      })}
      <Coda A={A} B={B} coda={coda} />
    </div>
  );
}
