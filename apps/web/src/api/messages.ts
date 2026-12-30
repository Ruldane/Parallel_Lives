import { ApiError } from "./client";

const MESSAGES: Record<string, string> = {
  offline: "Le serveur ne répond pas. Vérifiez qu’il est lancé, puis réessayez.",
  database_unavailable: "La base de données ne répond pas. Réessayez dans un instant.",
  unknown_link: "Ce lien n’ouvre plus aucun livre. Demandez-en un nouveau à la personne qui vous l’a donné.",
  unknown_story: "Ce lien n’ouvre aucune histoire. Elle a peut-être été supprimée.",
  discovery_disabled:
    "La recherche par le sens est un service optionnel. Lancez : docker compose --profile discovery up",
  invalid_fields: "Un des champs est vide, trop long ou contient une accolade. Corrigez-le et réessayez.",
  story_not_ready: "Cette histoire n’est pas encore terminée.",
  engine_unavailable: "Ce moteur n’est pas prêt. Vérifiez sa configuration ou choisissez l’autre.",
  agent_is_writing: "L’agent travaille déjà sur cette histoire.",
};

export function explain(error: unknown): string {
  const code = error instanceof ApiError ? error.code : "unknown";
  return MESSAGES[code] ?? "Quelque chose s’est mal passé. Rechargez la page et réessayez.";
}
