import { useState } from "react";
import { HIDDEN, JOINED, sideSeam, usePlaceSeam } from "../../app/seam";
import { useStudio } from "../../app/studio-state";
import { renderCoda, renderVolume } from "../../domain/render";
import type { Side } from "../../domain/types";
import { Button } from "../../ui/Button";
import { PrintSheet } from "../print/PrintSheet";
import { Parallel } from "./Parallel";
import { Reader } from "./Reader";

type View = Side | "both";

/** For the buyer. Both books are in this page, so it is never presented as a secret. */
export function PreviewPage() {
  const { story, personal } = useStudio();
  const [view, setView] = useState<View>("A");
  const [page, setPage] = useState(0);
  usePlaceSeam(view === "both" ? (story.scenes.length ? JOINED : HIDDEN) : sideSeam(view));
  const books = { A: renderVolume(story, personal, "A"), B: renderVolume(story, personal, "B") };
  const coda = renderCoda(story, personal);
  const show = (next: View) => {
    setView(next);
    setPage(0);
  };
  const views: [View, string][] = [
    ["A", `Livre I, ${personal.a}`],
    ["B", `Livre II, ${personal.b}`],
    ["both", "Ensemble"],
  ];
  return (
    <>
      <div className="preview-bar">
        <div role="group" aria-label="Point de vue" className="actions">
          {views.map(([name, label]) => (
            <button key={name} className="tab" aria-pressed={view === name} onClick={() => show(name)}>
              {label}
            </button>
          ))}
        </div>
        <p>Aperçu pour la personne qui offre. Les deux livres sont visibles ici.</p>
      </div>
      {view === "both" ? (
        <Parallel A={books.A} B={books.B} coda={coda} />
      ) : (
        <Reader
          volume={books[view]}
          page={page}
          onTurn={setPage}
          closing={
            <>
              <h2>Ce livre est fini.</h2>
              <p className="lead">L’autre livre raconte les mêmes minutes. Il sait ce que celui-ci ignore.</p>
              <Button look="strong" onClick={() => show(view === "A" ? "B" : "both")}>
                {view === "A" ? "Ouvrir le livre II" : "Lire les deux ensemble"}
              </Button>
            </>
          }
        />
      )}
      <PrintSheet A={books.A} B={books.B} coda={coda} />
    </>
  );
}
