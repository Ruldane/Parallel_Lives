import { useCallback, useMemo, useRef, useState, type PointerEvent } from "react";
import { useStudio } from "../../app/studio-state";
import { isComplete } from "../../domain/catalog";
import { card } from "../../domain/render";
import { SIDES } from "../../domain/types";
import { poster, sight } from "./poster";
import { useViewpoint } from "./useViewpoint";
import "./viewpoint.css";

function Strip() {
  const { story } = useStudio();
  return (
    <div className="strip">
      <p>
        <strong>{story.title}</strong>
        {isComplete(story) ? ", nouvelle complète en trois scènes. " : ", extrait d’une scène. "}
        <a href="#/bibliotheque">Changer d’histoire</a>
      </p>
      <div className="actions">
        <a className="button" href="#/apercu">
          Feuilleter
        </a>
        <button className="button strong" onClick={() => document.getElementById("cadeau")?.scrollIntoView()}>
          Offrir ces deux livres
        </button>
      </div>
    </div>
  );
}

function sayPlace(at: number): string {
  if (at < 35) return "Depuis la gauche, l’image du livre I";
  if (at > 65) return "Depuis la droite, l’image du livre II";
  return "Au milieu, une moitié de chaque image";
}

/** One sheet of pleated paper holds two pictures. Where the reader stands decides which one exists. */
export function Viewpoint() {
  const { story, personal } = useStudio();
  const canvas = useRef<HTMLCanvasElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(50);
  const print = useMemo(() => poster(card(story), personal), [story, personal]);
  const follow = useCallback((view: number) => {
    marker.current?.style.setProperty("--view", `${(view * 100).toFixed(2)}%`);
  }, []);
  const look = useViewpoint(canvas, print, follow);

  const pass = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    look((event.clientX - box.left) / box.width);
  };
  return (
    <section className="viewpoint">
      <h1 className="sr-only">Une histoire. Deux regards.</h1>
      <p className="claim" aria-hidden="true">
        <span>Une histoire.</span> <span>Deux regards.</span>
      </p>
      <div className="screen" onPointerMove={pass} onPointerLeave={() => look(at / 100)}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="ground" ref={marker} aria-hidden="true">
          <i />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label="Passer devant l’image"
          aria-valuetext={sayPlace(at)}
          onChange={(event) => {
            setAt(Number(event.target.value));
            look(Number(event.target.value) / 100);
          }}
        />
      </div>
      <p className="seen">
        {SIDES.map((side) => (
          <span key={side}>{sight(personal, card(story), side).join(" ")}</span>
        ))}
      </p>
      <Strip />
    </section>
  );
}
