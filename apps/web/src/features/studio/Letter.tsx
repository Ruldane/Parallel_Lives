import { useId } from "react";
import { useStudio } from "../../app/studio-state";
import { cleanInput, LIMITS } from "../../domain/fields";
import type { Personal } from "../../domain/types";

type Key = "place" | "phrase" | "memory";

function Blank({ name, label }: { name: Key; label: string }) {
  const { personal, setPersonal } = useStudio();
  const id = useId();
  const change = (value: string) => setPersonal({ [name]: cleanInput(value) } as Partial<Personal>);
  return (
    <div className="blank">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        rows={1}
        value={personal[name]}
        maxLength={LIMITS[name]}
        onChange={(event) => change(event.target.value)}
      />
      <span className="count" aria-hidden="true">
        {personal[name].length} / {LIMITS[name]}
      </span>
    </div>
  );
}

/** Three blanks. Each one becomes a gesture of the story, not a decoration. */
export function Letter() {
  return (
    <div className="letter-form">
      <h2>Vos mots</h2>
      <p className="lead">
        Votre phrase et votre souvenir entrent dans l’intrigue sans changer d’une virgule. Les pensées des
        personnages restent de la fiction.
      </p>
      <Blank name="place" label="Tout commence à" />
      <Blank name="phrase" label="Vous vous dites souvent" />
      <Blank name="memory" label="Et vous n’avez jamais oublié" />
    </div>
  );
}
