import { useEffect, useRef, type RefObject } from "react";
import { Sheet, type Print } from "../../art/pleats/Sheet";
import { FACES } from "./poster";

/** Walks once from the left to the right, then stops in the middle. Any gesture ends the walk. */
function walkBy(sheet: Sheet): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => undefined;
  sheet.look(0, 60);
  const steps = [setTimeout(() => sheet.look(1, 2.6), 900), setTimeout(() => sheet.look(0.5, 3.4), 2700)];
  return () => steps.forEach(clearTimeout);
}

/** Keeps one large sheet on its canvas and turns it toward the reader. */
export function useViewpoint(
  canvas: RefObject<HTMLCanvasElement | null>,
  print: Print,
  onView: (view: number) => void,
) {
  const sheet = useRef<Sheet | null>(null);
  const latest = useRef({ print, onView });
  const stopWalk = useRef<() => void>(() => undefined);

  useEffect(() => {
    latest.current = { print, onView };
    sheet.current?.refit(print);
  }, [print, onView]);

  useEffect(() => {
    if (!canvas.current) return;
    const paper = new Sheet(canvas.current, latest.current.print, {
      pleat: 30,
      onView: (view) => latest.current.onView(view),
    });
    sheet.current = paper;
    const size = new ResizeObserver(() => paper.refit());
    size.observe(canvas.current);
    let gone = false;
    void Promise.all(FACES.map((face) => document.fonts.load(face, "Une histoire."))).then(() => {
      if (!gone) paper.refit();
    });
    stopWalk.current = walkBy(paper);
    return () => {
      gone = true;
      stopWalk.current();
      size.disconnect();
      paper.release();
      sheet.current = null;
    };
  }, [canvas]);

  return (view: number) => {
    stopWalk.current();
    sheet.current?.look(view);
  };
}
