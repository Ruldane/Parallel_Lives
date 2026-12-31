import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { Cover } from "../../art/Cover";
import type { Rendered, Side, Volume } from "../../domain/types";
import { Button } from "../../ui/Button";
import { ChapterPage } from "../reader/ChapterPage";
import { Coda } from "../reader/Coda";
import { OnPaper } from "../reader/compositions/string/useRoom";
import "./print.css";

function PrintedBook({ volume }: { volume: Volume }) {
  return (
    <div className={`printed-book side-${volume.side}`}>
      <div className="printed-cover">
        <Cover story={volume.story} name={volume.narrator} side={volume.side} />
      </div>
      {volume.chapters.map((chapter, index) => (
        <ChapterPage
          key={index}
          story={volume.story}
          chapter={chapter}
          side={volume.side}
          number={index + 1}
        />
      ))}
    </div>
  );
}

type Choice = Side | "both";
type Props = { A?: Volume; B?: Volume; coda?: Rendered[] };

function Chooser({ choice, onChoose }: { choice: Choice; onChoose: (choice: Choice) => void }) {
  const id = useId();
  return (
    <div className="print-bar">
      <label htmlFor={id}>Imprimer en A5</label>
      <select id={id} value={choice} onChange={(event) => onChoose(event.target.value as Choice)}>
        <option value="A">Le livre I seul</option>
        <option value="B">Le livre II seul</option>
        <option value="both">Les deux livres et la fin</option>
      </select>
      <Button onClick={() => window.print()}>Imprimer ou enregistrer en PDF</Button>
    </div>
  );
}

/** Hidden on screen. An invited reader only has one volume here, so only that one can be printed. */
export function PrintSheet({ A, B, coda }: Props) {
  const [choice, setChoice] = useState<Choice>("both");
  const shows = (side: Side) => choice === "both" || choice === side;
  return (
    <>
      {A && B && <Chooser choice={choice} onChoose={setChoice} />}
      {createPortal(
        <OnPaper value={true}>
          <div className="print-sheet" aria-hidden="true">
            {A && shows("A") && <PrintedBook volume={A} />}
            {B && shows("B") && <PrintedBook volume={B} />}
            {A && B && coda && choice === "both" && <Coda A={A} B={B} coda={coda} />}
          </div>
        </OnPaper>,
        document.body,
      )}
    </>
  );
}
