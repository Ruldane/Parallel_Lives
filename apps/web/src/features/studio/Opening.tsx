import { useStudio } from "../../app/studio-state";
import { Cover } from "../../art/Cover";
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
    <section className="opening" aria-label="Vos deux livres">
      <div className="half side-A">
        <div className="words">
          <NameField side="A" />
        </div>
        <Cover story={cover} name={personal.a || " "} side="A" />
      </div>
      <div className="half side-B">
        <Cover story={cover} name={personal.b || " "} side="B" />
        <div className="words">
          <NameField side="B" />
        </div>
      </div>
    </section>
  );
}
