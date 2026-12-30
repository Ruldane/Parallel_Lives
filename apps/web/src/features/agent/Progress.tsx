import type { StoryPageData } from "../../api/client";
import { Button } from "../../ui/Button";

type Job = NonNullable<StoryPageData["job"]>;
type Call = Job["calls"][number];

const STEPS: Record<string, string> = {
  plan: "Le plan et les deux secrets",
  volume_A: "Le livre I, sans connaître le secret du second",
  volume_B: "Le livre II, sans connaître le secret du premier",
  coda: "La fin commune",
  repair_A: "Correction d’un passage du livre I",
  repair_B: "Correction d’un passage du livre II",
};

const STATES: Record<Call["state"], string> = {
  sent: "En cours",
  done: "Écrit",
  failed: "Échec",
  uncertain: "Sans réponse",
};

const TROUBLES: Record<string, string> = {
  not_signed_in: "Le moteur refuse la connexion. Vérifiez la clé ou le jeton dans le fichier .env.",
  refused: "Le modèle a refusé d’écrire cette histoire. Changez l’idée et recommencez.",
  limit: "La limite d’utilisation est atteinte. Attendez, puis reprenez.",
  too_long: "La réponse était trop longue et a été coupée. Reprenez l’écriture.",
  unreachable: "Le service du modèle ne répond pas. Reprenez dans quelques minutes.",
  bad_answer:
    "Les corrections n’ont pas suffi à rendre les deux livres cohérents. Reprenez ou changez l’idée.",
  budget: "Le prochain appel pourrait dépasser le montant maximum. L’agent s’est arrêté avant.",
  engine_missing: "Ce moteur n’est pas installé dans le service d’écriture.",
  interrupted: "Le service d’écriture s’est arrêté pendant un appel.",
};

const dollars = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 3,
});

function Trouble({ job, onRelaunch, busy }: { job: Job; onRelaunch: () => void; busy: boolean }) {
  return (
    <div className="alert" role="alert">
      <p>{TROUBLES[job.error ?? ""] ?? "L’écriture s’est arrêtée sur une erreur inattendue."}</p>
      {job.status === "interrupted" && (
        <p>Le dernier appel a peut-être été facturé. Consultez votre compte avant de reprendre.</p>
      )}
      <Button busy={busy} onClick={onRelaunch}>
        Reprendre où l’agent s’est arrêté
      </Button>
    </div>
  );
}

/** Each line is a real call. The repairs are shown, because they are the point of the checks. */
export function Progress({ job, onRelaunch, busy }: { job: Job; onRelaunch: () => void; busy: boolean }) {
  const stopped = job.status === "failed" || job.status === "interrupted";
  return (
    <section className="progress" aria-label="Avancement">
      <ol aria-live="polite">
        {job.calls.map((call, index) => (
          <li key={index} data-state={call.state} data-step={call.name}>
            <span>{STEPS[call.name] ?? call.name}</span>
            <span>
              {STATES[call.state]}
              {(call.cost_usd ?? 0) > 0 && `, ${dollars.format(call.cost_usd ?? 0)}`}
            </span>
          </li>
        ))}
        {job.status === "done" && (
          <li data-state="done">
            <span>Contrôle des secrets, des citations et des heures</span>
            <span>Aucun problème</span>
          </li>
        )}
      </ol>
      {job.status === "queued" && <p>L’agent commence dans un instant.</p>}
      {job.engine === "anthropic" && (
        <p className="notice">
          Dépensé : {dollars.format(job.spent_usd)} sur {dollars.format(job.budget_usd)} au maximum.
        </p>
      )}
      {stopped && <Trouble job={job} onRelaunch={onRelaunch} busy={busy} />}
    </section>
  );
}
