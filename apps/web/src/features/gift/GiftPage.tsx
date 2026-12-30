import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { api, type GiftStatus } from "../../api/client";
import { explain } from "../../api/messages";
import { go, privateLink } from "../../app/router";
import { HIDDEN, usePlaceSeam } from "../../app/seam";
import { SIDES } from "../../domain/types";
import { Button } from "../../ui/Button";
import { CopyLink } from "../../ui/CopyLink";
import { DeleteGift } from "./DeleteGift";
import "./gift.css";
import { ReaderCard } from "./ReaderCard";

const DATE = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

function EndingSwitch({ gift, token }: { gift: GiftStatus; token: string }) {
  const queries = useQueryClient();
  const open = useMutation({
    mutationFn: () => api.openEnding(token),
    onSuccess: (status) => queries.setQueryData(["gift", token], status),
  });
  const finished = gift.progress.every((p) => p.finished_at);
  if (gift.unlocked || finished)
    return <p className="lead">La fin commune est ouverte. Chaque lien mène maintenant aux deux livres.</p>;
  return (
    <div className="ending">
      <p>
        La fin commune s’ouvrira quand les deux livres seront terminés. Vous pouvez aussi l’ouvrir vous-même.
      </p>
      <Button busy={open.isPending} onClick={() => open.mutate()}>
        Ouvrir la fin maintenant
      </Button>
      {open.error && <p role="alert">{explain(open.error)}</p>}
    </div>
  );
}

/** The buyer follows the reading without seeing anything a reader has not reached. */
export function GiftPage({ token }: { token: string }) {
  usePlaceSeam(HIDDEN);
  const [deleted, setDeleted] = useState(false);
  const gift = useQuery({
    queryKey: ["gift", token],
    queryFn: () => api.gift(token),
    refetchInterval: (query) => (query.state.data && !deleted ? 15_000 : false),
    enabled: !deleted,
  });
  if (deleted)
    return (
      <div className="sheet">
        <h1 className="big">Le cadeau est supprimé</h1>
        <p className="lead">Les deux livres, la fin et vos réponses ne sont plus sur ce serveur.</p>
        <Button onClick={() => go("")}>Revenir au studio</Button>
      </div>
    );
  if (gift.error) return <p className="sheet alert">{explain(gift.error)}</p>;
  if (!gift.data) return <p className="sheet">Ouverture du cadeau</p>;
  const { story, names, expires_at } = gift.data;
  return (
    <div className="sheet gift-page">
      <h1 className="big">{story.title}</h1>
      <p className="lead">
        Donnez un lien à {names.A} et l’autre à {names.B}. Chaque lien n’apparaît qu’une fois : copiez-les
        avant de fermer cette page.
      </p>
      <div className="readers">
        {SIDES.map((side) => (
          <ReaderCard key={side} side={side} owner={token} gift={gift.data} />
        ))}
      </div>
      <EndingSwitch gift={gift.data} token={token} />
      <CopyLink label="Votre lien de suivi, à garder pour vous" link={privateLink("cadeau", token)} />
      <p className="notice">Ce cadeau reste sur le serveur jusqu’au {DATE.format(new Date(expires_at))}.</p>
      <DeleteGift token={token} onDeleted={() => setDeleted(true)} />
    </div>
  );
}
