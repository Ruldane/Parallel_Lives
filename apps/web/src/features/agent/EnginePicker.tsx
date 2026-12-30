import type { EngineState } from "../../api/client";

type Id = EngineState["id"];

export const ENGINES: Record<Id, { name: string; about: string; missing: string; consent: string }> = {
  anthropic: {
    name: "Anthropic",
    about: "Une clé API, utilisée par le serveur uniquement.",
    missing: "Ajoutez ANTHROPIC_API_KEY dans le fichier .env, puis relancez le service worker.",
    consent:
      "Votre idée et vos mots seront envoyés à Anthropic. L’agent s’arrête avant de dépasser le montant affiché.",
  },
  "claude-code": {
    name: "Claude Code",
    about: "Votre abonnement Claude, sans clé API.",
    missing: "Lancez claude setup-token, puis ajoutez CLAUDE_CODE_OAUTH_TOKEN dans le fichier .env.",
    consent:
      "Votre idée et vos mots seront envoyés à Claude. L’écriture compte dans les limites de votre abonnement.",
  },
  rehearsal: {
    name: "Répétition",
    about: "Une histoire déjà écrite, pour essayer le parcours.",
    missing: "",
    consent: "Aucun modèle n’est appelé. Le résultat ne dépend pas de votre idée.",
  },
};

type Props = { engines: EngineState[]; value: Id | null; onChange: (id: Id) => void };

export function EnginePicker({ engines, value, onChange }: Props) {
  if (engines.length === 0)
    return <p className="alert">Le service d’écriture est arrêté. Lancez : docker compose up worker</p>;
  return (
    <fieldset className="engines">
      <legend>Qui écrit ?</legend>
      {engines.map(({ id, ready, model }) => (
        <label key={id} className="engine" data-ready={ready}>
          <input
            type="radio"
            name="engine"
            value={id}
            disabled={!ready}
            checked={value === id}
            onChange={() => onChange(id)}
          />
          <strong>{ENGINES[id].name}</strong>
          <span>{ENGINES[id].about}</span>
          <span>{ready ? (id === "rehearsal" ? "Gratuit" : `Modèle : ${model}`) : ENGINES[id].missing}</span>
        </label>
      ))}
    </fieldset>
  );
}
