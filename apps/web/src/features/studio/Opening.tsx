import { useStudio } from "../../app/studio-state";
import { Cover } from "../../art/Cover";
import { isComplete } from "../../domain/catalog";
import { cleanInput, LIMITS } from "../../domain/fields";
import { card } from "../../domain/render";
import type { Side } from "../../domain/types";
import "./opening.css";

function NameField({ side }: { side: Side }) {
  const { personal, setPersonal } = useStudio();
  const key = side === "A" ? "a" : "b";
  return (
    <label className="name-field">
      <span>{side === "A" ? "Livre I, raconté par" : "Livre II, raconté par"}</span>
      <input
        value={personal[key]}
        maxLength={LIMITS[key]}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => setPersonal({ [key]: cleanInput(event.target.value) })}
      />
    </label>
  );
}

/** The two covers meet at the seam like an open book. A name typed here is on its cover at once. */
export function Opening() {
  const { story, personal } = useStudio();
  const cover = card(story);
  return (
    <section className="opening">
      <h1 className="sr-only">Une histoire. Deux regards.</h1>
      <div className="half side-A">
        <div className="words">
          <p className="claim" aria-hidden="true">
            Une <span>histoire.</span>
          </p>
          <NameField side="A" />
        </div>
        <Cover story={cover} name={personal.a || " "} side="A" />
      </div>
      <div className="half side-B">
        <Cover story={cover} name={personal.b || " "} side="B" />
        <div className="words">
          <p className="claim" aria-hidden="true">
            Deux <span>regards.</span>
          </p>
          <NameField side="B" />
        </div>
      </div>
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
          <button
            className="button strong"
            onClick={() => document.getElementById("cadeau")?.scrollIntoView()}
          >
            Offrir ces deux livres
          </button>
        </div>
      </div>
    </section>
  );
}
