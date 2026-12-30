import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { api, type OpenVolume } from "../../api/client";
import { explain } from "../../api/messages";
import { go } from "../../app/router";
import { OPEN, sideSeam, usePlaceSeam, type Seam } from "../../app/seam";
import { Cover } from "../../art/Cover";
import type { Volume } from "../../domain/types";
import { Button } from "../../ui/Button";
import { PrintSheet } from "../print/PrintSheet";
import { Reader } from "../reader/Reader";
import "./gift.css";

function Invitation({ volume, resume, onOpen }: { volume: Volume; resume: boolean; onOpen: () => void }) {
  return (
    <div className={`invitation side-${volume.side}`}>
      <Cover story={volume.story} name={volume.narrator} side={volume.side} />
      <div>
        <h1 className="big">{volume.narrator}, ce livre est le vôtre.</h1>
        <p className="lead">
          {volume.other} tient l’autre. Vos deux livres racontent le même moment, mais ils ne savent pas la
          même chose. Gardez votre version pour vous jusqu’à la dernière page.
        </p>
        <Button look="strong" onClick={onOpen}>
          {resume ? "Reprendre ma lecture" : "Ouvrir mon livre"}
        </Button>
      </div>
    </div>
  );
}

function Closing({ token, open }: { token: string; open: OpenVolume }) {
  const { volume, ending_open } = open;
  if (ending_open)
    return (
      <>
        <h2>La dernière page est ouverte.</h2>
        <p className="lead">{volume.other} vous attend de l’autre côté de la pliure.</p>
        <Button look="strong" onClick={() => go(`ensemble/${token}`)}>
          Lire ensemble
        </Button>
      </>
    );
  return (
    <>
      <h2>Vous avez lu votre moitié.</h2>
      <p className="lead">
        {volume.other} n’a pas encore fini. Cette page s’ouvrira toute seule, ou lors de votre prochaine
        visite.
      </p>
      <p>D’ici là, une seule règle : ne racontez rien.</p>
      <Button onClick={() => window.print()}>Imprimer mon livre</Button>
    </>
  );
}

function seamOf(open: OpenVolume | undefined, reading: boolean): Seam {
  if (!open || !reading) return OPEN;
  return sideSeam(open.volume.side, open.finished && !open.ending_open);
}

/** The server sends this reader's book only. The other one is not in the page, even hidden. */
export function ReadingPage({ token }: { token: string }) {
  const queries = useQueryClient();
  const [page, setPage] = useState<number | null>(null);
  const book = useQuery({
    queryKey: ["volume", token],
    queryFn: () => api.volume(token),
    refetchInterval: ({ state }) => (state.data?.finished && !state.data.ending_open ? 10_000 : false),
  });
  const { mutate: save } = useMutation({
    mutationFn: (read: number) => api.progress(token, read),
    onSuccess: (next) => queries.setQueryData(["volume", token], next),
  });
  const turn = useCallback(
    (next: number) => {
      setPage(next);
      save(next);
    },
    [save],
  );
  usePlaceSeam(seamOf(book.data, page !== null));
  if (book.error) return <p className="sheet alert">{explain(book.error)}</p>;
  if (!book.data) return <p className="sheet">Ouverture du livre</p>;
  const { volume, chapters_read } = book.data;
  if (page === null)
    return <Invitation volume={volume} resume={chapters_read > 0} onOpen={() => setPage(chapters_read)} />;
  return (
    <>
      <Reader
        volume={volume}
        page={page}
        onTurn={turn}
        closing={<Closing token={token} open={book.data} />}
      />
      <PrintSheet {...{ [volume.side]: volume }} />
    </>
  );
}
