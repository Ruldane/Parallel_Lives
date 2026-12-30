import { useStudio } from "../../app/studio-state";
import { cleanInput, LIMITS } from "../../domain/fields";
import type { Personal } from "../../domain/types";

const FIELDS: [keyof Personal, string][] = [
  ["a", "Premier prénom"],
  ["b", "Second prénom"],
  ["place", "Lieu"],
  ["phrase", "Votre phrase"],
  ["memory", "Un souvenir en une phrase"],
];

export function DetailFields() {
  const { personal, setPersonal } = useStudio();
  return (
    <fieldset className="details">
      <legend>Vos mots</legend>
      {FIELDS.map(([key, label]) => {
        const Field = key === "memory" ? "textarea" : "input";
        return (
          <label key={key} className={`detail-${key}`}>
            <span>{label}</span>
            <Field
              value={personal[key]}
              maxLength={LIMITS[key]}
              onChange={(event) => setPersonal({ [key]: cleanInput(event.target.value) })}
            />
          </label>
        );
      })}
    </fieldset>
  );
}
