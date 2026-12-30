import { useMutation } from "@tanstack/react-query";
import { api } from "../../api/client";
import { explain } from "../../api/messages";
import { go } from "../../app/router";
import { useStudio } from "../../app/studio-state";
import { problemWith } from "../../domain/fields";
import { Button } from "../../ui/Button";
import { keepLinks } from "./fresh-links";

function useCreateGift() {
  const { story, storyKey, personal } = useStudio();
  return useMutation({
    mutationFn: () => {
      const source = storyKey ? { story_key: storyKey } : { story_id: story.id };
      return api.createGift({ ...source, personal });
    },
    onSuccess: (gift) => {
      keepLinks(gift);
      go(`cadeau/${gift.links.owner}`);
    },
  });
}

function PrivateGift() {
  const { personal } = useStudio();
  const gift = useCreateGift();
  const problem = problemWith(personal);
  return (
    <>
      <p className="lead">
        Chaque personne reçoit un lien vers son livre et lui seul. Quand les deux livres sont lus, la dernière
        page s’ouvre pour tout le monde.
      </p>
      <p className="notice">
        Vos réponses seront enregistrées sur ce serveur pendant un an, puis effacées. Vous pourrez les
        supprimer avant. Rien n’est envoyé : vous copiez les liens.
      </p>
      {problem && <p className="alert">{problem}</p>}
      {gift.error && (
        <p className="alert" role="alert">
          {explain(gift.error)}
        </p>
      )}
      <div className="actions">
        <Button look="strong" busy={gift.isPending} disabled={Boolean(problem)} onClick={() => gift.mutate()}>
          {gift.isPending ? "Création des liens" : "Créer les deux liens"}
        </Button>
        <a href="#/apercu">Relire et imprimer</a>
      </div>
    </>
  );
}

function OfflineGift() {
  return (
    <>
      <p className="lead">
        Cette édition tient dans un seul fichier. Elle fonctionne sans réseau et ne garde rien.
      </p>
      <p className="notice">
        Elle contient les deux livres : imprimez-les séparément pour garder la surprise. Les liens privés
        demandent la version serveur.
      </p>
      <a className="button strong" href="#/apercu">
        Relire et imprimer
      </a>
    </>
  );
}

export function GiftPanel() {
  const { story } = useStudio();
  return (
    <div className="gift-panel">
      <h2>Offrir {story.title}</h2>
      {__OFFLINE__ ? <OfflineGift /> : <PrivateGift />}
    </div>
  );
}
