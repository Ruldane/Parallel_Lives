import { useEffect, useRef, type ReactNode } from "react";
import type { Volume } from "../../domain/types";
import { Button } from "../../ui/Button";
import { ChapterPage } from "./ChapterPage";
import "./pages.css";
import "./reader.css";

type Props = {
  volume: Volume;
  /** Zero-based page. The page after the last chapter is the closing page. */
  page: number;
  onTurn: (page: number) => void;
  closing: ReactNode;
};

function useArrows(page: number, last: number, onTurn: (page: number) => void) {
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [role=slider]")
      )
        return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" && page < last) onTurn(page + 1);
      if (event.key === "ArrowLeft" && page > 0) onTurn(page - 1);
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [page, last, onTurn]);
}

export function Reader({ volume, page, onTurn, closing }: Props) {
  const last = volume.chapters.length;
  const chapter = volume.chapters[page];
  const top = useRef<HTMLDivElement>(null);
  const turned = useRef(page);
  useArrows(page, last, onTurn);
  useEffect(() => {
    if (turned.current === page) return;
    turned.current = page;
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }, [page]);
  return (
    <section className={`reader side-${volume.side}`} aria-label={`Livre de ${volume.narrator}`}>
      <div className="book" ref={top} tabIndex={-1}>
        <p className="running">
          <span>{volume.story.title}</span>
          <span>{volume.narrator}</span>
        </p>
        <div className="turning" key={page}>
          {chapter ? (
            <ChapterPage story={volume.story} chapter={chapter} side={volume.side} number={page + 1} />
          ) : (
            <div className="page closing">{closing}</div>
          )}
        </div>
      </div>
      <nav className="turner" aria-label="Pages">
        <Button onClick={() => onTurn(page - 1)} disabled={page === 0}>
          Page précédente
        </Button>
        <span aria-live="polite">{chapter ? `Page ${page + 1} sur ${last}` : "Fin du livre"}</span>
        <Button look="strong" onClick={() => onTurn(page + 1)} disabled={page >= last}>
          {page === last - 1 ? "Terminer" : "Page suivante"}
        </Button>
      </nav>
    </section>
  );
}
