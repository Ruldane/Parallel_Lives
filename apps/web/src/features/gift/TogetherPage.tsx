import { useQuery } from "@tanstack/react-query";
import { api, ApiError } from "../../api/client";
import { explain } from "../../api/messages";
import { go } from "../../app/router";
import { JOINED, usePlaceSeam } from "../../app/seam";
import { Button } from "../../ui/Button";
import { Parallel } from "../reader/Parallel";
import "./gift.css";

export function TogetherPage({ token }: { token: string }) {
  usePlaceSeam(JOINED);
  const both = useQuery({ queryKey: ["together", token], queryFn: () => api.together(token), retry: false });
  if (both.error instanceof ApiError && both.error.code === "ending_closed")
    return (
      <div className="sheet">
        <h1 className="big">Pas encore.</h1>
        <p className="lead">La fin s’ouvre quand les deux livres sont terminés.</p>
        <Button look="strong" onClick={() => go(`lire/${token}`)}>
          Revenir à mon livre
        </Button>
      </div>
    );
  if (both.error) return <p className="sheet alert">{explain(both.error)}</p>;
  if (!both.data) return <p className="sheet">Rapprochement des deux livres</p>;
  return (
    <>
      <h1 className="big together-title">{both.data.A.story.title}</h1>
      <Parallel {...both.data} />
    </>
  );
}
