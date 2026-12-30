import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { api, type GiftStatus } from "../../api/client";
import { explain } from "../../api/messages";
import { privateLink } from "../../app/router";
import { Cover } from "../../art/Cover";
import type { Side } from "../../domain/types";
import { Button } from "../../ui/Button";
import { CopyLink } from "../../ui/CopyLink";
import { linksOf, renewLink } from "./fresh-links";

function progressText(gift: GiftStatus, side: Side): string {
  const progress = gift.progress.find((p) => p.side === side);
  if (progress?.finished_at) return "Livre terminé";
  if (!progress?.opened_at) return "Pas encore ouvert";
  return `Lecture en cours, ${progress.chapters_read} page${progress.chapters_read > 1 ? "s" : ""} sur ${progress.chapters}`;
}

type Props = { side: Side; owner: string; gift: GiftStatus };

export function ReaderCard({ side, owner, gift }: Props) {
  const [token, setToken] = useState(linksOf(owner)[side]);
  const renew = useMutation({
    mutationFn: () => api.replaceLink(owner, side),
    onSuccess: ({ token: next }) => {
      renewLink(owner, side, next);
      setToken(next);
    },
  });
  const name = gift.names[side] ?? "";
  return (
    <section className={`reader-card side-${side}`}>
      <Cover story={gift.story} name={name} side={side} />
      <div>
        <h2>{name}</h2>
        <p>{progressText(gift, side)}</p>
        {token ? (
          <CopyLink label={`Lien de ${name}`} link={privateLink("lire", token)} />
        ) : (
          <p>Ce lien a déjà été montré. Un nouveau lien remplacera l’ancien et gardera la progression.</p>
        )}
        <Button look="link" busy={renew.isPending} onClick={() => renew.mutate()}>
          Remplacer ce lien
        </Button>
        {renew.error && <p role="alert">{explain(renew.error)}</p>}
      </div>
    </section>
  );
}
