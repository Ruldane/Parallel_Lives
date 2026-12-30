import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api, type EngineState } from "../../api/client";
import { explain } from "../../api/messages";
import { go } from "../../app/router";
import { HIDDEN, usePlaceSeam } from "../../app/seam";
import { useStudio } from "../../app/studio-state";
import { problemWith } from "../../domain/fields";
import { Button } from "../../ui/Button";
import { DetailFields } from "./DetailFields";
import { EnginePicker, ENGINES } from "./EnginePicker";
import { FromTerminal } from "./FromTerminal";
import "./agent.css";

const BUDGET = 1.5;

function launchLabel(engine: EngineState["id"] | null): string {
  if (engine === "anthropic") return `Lancer l’écriture, ${BUDGET.toFixed(2).replace(".", ",")} $ au maximum`;
  return "Lancer l’écriture";
}

/** Nothing leaves the machine before the person presses the button and knows what it can cost. */
export function AgentPage() {
  usePlaceSeam(HIDDEN);
  const { personal } = useStudio();
  const [prompt, setPrompt] = useState("");
  const [engine, setEngine] = useState<EngineState["id"] | null>(null);
  const engines = useQuery({ queryKey: ["engines"], queryFn: api.engines, refetchInterval: 15_000 });
  const problem = problemWith(personal);
  const launch = useMutation({
    mutationFn: (id: EngineState["id"]) =>
      api.commission({ prompt, personal, engine: id, budget_usd: BUDGET }),
    onSuccess: ({ key }) => go(`histoire/${key}`),
  });
  return (
    <div className="sheet agent">
      <h1 className="big">Racontez l’idée. Deux voix l’écrivent.</h1>
      <p className="lead">
        L’agent prépare un secret pour chaque personnage, puis écrit les deux livres séparément. Un contrôle
        sans modèle compare ensuite les textes et renvoie les passages qui trahissent un secret.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (engine && !launch.isPending) launch.mutate(engine);
        }}
      >
        <label className="idea">
          <span>Votre idée</span>
          <textarea
            required
            rows={4}
            maxLength={700}
            value={prompt}
            placeholder="Deux voisins se disputent un pot de basilic qui change de fenêtre pendant la nuit."
            onChange={(event) => setPrompt(event.target.value)}
          />
        </label>
        <DetailFields />
        <EnginePicker engines={engines.data ?? []} value={engine} onChange={setEngine} />
        {problem && <p className="alert">{problem}</p>}
        {(launch.error ?? engines.error) && (
          <p className="alert" role="alert">
            {explain(launch.error ?? engines.error)}
          </p>
        )}
        {engine && <p className="notice">{ENGINES[engine].consent}</p>}
        <Button
          type="submit"
          look="strong"
          busy={launch.isPending}
          disabled={!engine || !prompt.trim() || Boolean(problem)}
        >
          {launchLabel(engine)}
        </Button>
      </form>
      <FromTerminal />
    </div>
  );
}
